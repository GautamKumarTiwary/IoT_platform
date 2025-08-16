from fastapi import APIRouter, HTTPException, Depends, Query
from sqlalchemy.orm import Session
from app.schemas.data import IoTData
from app.database.questdb import insert_data_questdb
from app.database.mysql import SessionLocal
from app.utils.token_helper import verify_api_token
from app.models.device import Device
from datetime import datetime
import httpx
from app.config import settings
import csv
import io
from fastapi.responses import StreamingResponse

router = APIRouter()

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# POST endpoint to insert IoT data
@router.post("/post")
def post_data(data: IoTData, token: str = Query(...), db: Session = Depends(get_db)):
    user_id, role = verify_api_token(token, db)

    if role == "data_consumer":
        raise HTTPException(status_code=403, detail="Data Consumers are not allowed to post data")

    if role == "data_owner":
        device = db.query(Device).filter(Device.device_id == data.device_id).first()
        if not device or device.added_by_user != user_id:
            raise HTTPException(status_code=403, detail="You can only post data to your own devices")

    insert_data_questdb(datetime.utcnow(), data.value, data.measurement, data.device_id)
    return {"detail": "Data inserted into QuestDB"}

# GET endpoint to fetch data by device_id
@router.get("/get")
def get_device_data(token: str = Query(...), device_id: str = Query(...), db: Session = Depends(get_db)):
    _, _ = verify_api_token(token, db)  # All roles can view

    query = f"SELECT * FROM iotdata WHERE device_id = '{device_id}'"
    response = httpx.get(
        f"{settings.QUESTDB_HOST}/exec",
        params={"query": query}
    )

    if response.status_code != 200:
        raise HTTPException(status_code=500, detail="Failed to fetch data from QuestDB")

    result = response.json()
    return {
        "columns": result.get("columns"),
        "data": result.get("dataset")
    }

# ✅ GET endpoint to export data as CSV
@router.get("/export-csv")
def export_data_as_csv(
    token: str = Query(...),
    device_id: str = Query(...),
    db: Session = Depends(get_db)
):
    _, role = verify_api_token(token, db)

    # All roles can export data
    query = f"SELECT * FROM iotdata WHERE device_id = '{device_id}'"
    response = httpx.get(
        f"{settings.QUESTDB_HOST}/exec",
        params={"query": query}
    )

    if response.status_code != 200:
        raise HTTPException(status_code=500, detail="Failed to fetch data from QuestDB")

    result = response.json()
    columns = [col["name"] for col in result.get("columns", [])]
    data = result.get("dataset", [])

    # Create CSV in memory
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(columns)  # Header
    writer.writerows(data)    # Rows

    output.seek(0)
    return StreamingResponse(
        output,
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename={device_id}_data.csv"}
    )
