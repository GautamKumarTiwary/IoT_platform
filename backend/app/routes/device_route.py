from fastapi import APIRouter, Depends, HTTPException, Query, Request
from sqlalchemy.orm import Session
from fastapi.responses import JSONResponse
from app.models.device import Device
from app.models.user import User
from app.schemas.device import DeviceCreate, DeviceUpdate, DeviceOut, Freq
from app.database.mysql import SessionLocal
from app.utils.token_helper import verify_api_token, get_token

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/add", response_model=DeviceOut)
def add_device(device: DeviceCreate, token: str, db: Session = Depends(get_db)):
    user_id, role = verify_api_token(token, db)

    if role == "data_consumer":
        raise HTTPException(status_code=403, detail="Data consumers cannot add devices")

    # Safely add `added_by_user` using dict
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    new_device = Device(**device.dict(), added_by_user=user.name)

    db.add(new_device)
    db.commit()
    db.refresh(new_device)
    return new_device

from fastapi import Request

@router.put("/update/{device_id}")
async def update_device(device_id: str, request: Request, token: str, db: Session = Depends(get_db)):
    body = await request.json()
    print("🔍 Raw incoming request body:", body)  # Add this for debugging

    device = DeviceUpdate(**body)  # Validate after logging

    user_id, role = verify_api_token(token, db)

    existing = db.query(Device).filter(Device.device_id == device_id).first()
    if not existing:
        raise HTTPException(status_code=404, detail="Device not found")

    if role == "data_consumer":
        raise HTTPException(status_code=403, detail="Data consumers cannot update devices")

    if role != "admin" and existing.added_by_user != user_id:
        raise HTTPException(status_code=403, detail="You can only update your own devices")

    for field, value in device.dict(exclude_unset=True).items():
        setattr(existing, field, value)

    db.commit()
    return {"detail": "Device updated"}


from fastapi.encoders import jsonable_encoder
from fastapi.responses import JSONResponse

@router.get("/list", response_model=list[DeviceOut])
def list_devices(token: str = Depends(get_token), db: Session = Depends(get_db)):
    user_id, role = verify_api_token(token, db)

    try:
        if role in ["admin", "data_consumer"]:
            devices = db.query(Device).all()
        else:
            devices = db.query(Device).filter(Device.added_by_user == user.name).all()

        # Manually convert `data_generation_frequency` to Enum if necessary
        for device in devices:
            try:
                device.data_generation_frequency = Freq(device.data_generation_frequency)
            except ValueError:
                raise HTTPException(
                    status_code=500,
                    detail=f"Invalid frequency '{device.data_generation_frequency}' in DB for device {device.device_id}"
                )

        return devices

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

@router.get("/search", response_model=list[DeviceOut])
def search_devices(
    name: str = Query(None),
    location: str = Query(None),
    latitude: float = Query(None),
    longitude: float = Query(None),
    added_by: int = Query(None),
    token: str = '',
    db: Session = Depends(get_db)
):
    try:
        user_id, role = verify_api_token(token, db)

        query = db.query(Device)

        if role not in ["admin", "data_consumer"]:
            query = query.filter(Device.added_by_user == user_id)

        if name := name and name.strip():
            query = query.filter(Device.name.ilike(f"%{name}%"))
        if location := location and location.strip():
            query = query.filter(Device.location.ilike(f"%{location}%"))
        if latitude is not None:
            query = query.filter(Device.latitude == latitude)
        if longitude is not None:
            query = query.filter(Device.longitude == longitude)
        if added_by is not None:
            query = query.filter(Device.added_by_user == added_by)

        devices = query.all()

        for device in devices:
            try:
                device.data_generation_frequency = Freq(device.data_generation_frequency)
            except ValueError:
                raise HTTPException(
                    status_code=500,
                    detail=f"Invalid frequency '{device.data_generation_frequency}' in DB for device {device.device_id}"
                )

        return devices

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})
    
@router.delete("/delete/{device_id}")
def delete_device(device_id: str, token: str, db: Session = Depends(get_db)):
    user_id, role = verify_api_token(token, db)

    if role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can delete devices")

    device = db.query(Device).filter(Device.device_id == device_id).first()
    if not device:
        raise HTTPException(status_code=404, detail="Device not found")

    info = {
        "name": device.name,
        "description": device.description,
        "latitude": device.latitude,
        "longitude": device.longitude,
        "data_generation_frequency": device.data_generation_frequency,
        "added_time": device.added_time
    }

    db.delete(device)
    db.commit()
    return {"deleted_device": info}