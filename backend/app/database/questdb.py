import httpx
from app.config import settings
from datetime import datetime

def insert_data_questdb(timestamp: datetime, value: float, measurement: str, device_id: str):
    line = (
        f"iotdata,device_id={device_id},measurement={measurement} "
        f"value={value} {int(timestamp.timestamp() * 1_000_000)}"
    )

    url = f"{settings.QUESTDB_HOST}/write"  # ✅ WAL-enabled ingestion
    headers = {"Content-Type": "text/plain"}

    response = httpx.post(url, content=line, headers=headers)

    if response.status_code not in (200, 204):
        raise Exception(f"Failed to insert data into QuestDB: {response.status_code} - {response.text}")
