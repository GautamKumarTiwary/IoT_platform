# schemas/iotdata.py
from pydantic import BaseModel

class IoTData(BaseModel):
    device_id: str
    measurement: str
    value: float
