from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from enum import Enum

# -------------------------------
# ENUM for data generation frequency
# -------------------------------
class Freq(str, Enum):
    ten_second = "10s"
    twen_second = "20s"
    thirty_second = "30s"
    one_min = "1m"
    two_min = "2m"
    five_min = "5m"
    ten_min = "10m"
    one_hr = "1h"

# -------------------------------
# BASE class for shared device fields
# -------------------------------
class DeviceBase(BaseModel):
    name: str
    description: str
    location: str
    latitude: float
    longitude: float
    data_type: str
    data_unit: str
    data_generation_frequency: Freq
    added_time: str  # or datetime, depending on frontend format

# -------------------------------
# Used when creating a new device
# -------------------------------
class DeviceCreate(DeviceBase):
    device_id: str  # frontend sends this
    # ⛔ No added_by_user (set from backend using API token)

# -------------------------------
# Used when updating a device
# -------------------------------
from typing import Optional

class DeviceUpdate(BaseModel):
    name: Optional[str]
    description: Optional[str]
    latitude: Optional[float]
    longitude: Optional[float]
    location: Optional[str]
    data_generation_frequency: Optional[Freq]
    modified_by: Optional[str] = None  # ✅ Optional with default


# -------------------------------
# Used when returning device data
# -------------------------------
class DeviceOut(BaseModel):
    name: str
    device_id: str
    description: Optional[str]
    latitude: float
    longitude: float
    location: Optional[str]
    data_type: Optional[str]
    data_unit: Optional[str]
    data_generation_frequency: Optional[Freq]
    added_time: Optional[datetime]
    added_by_user: Optional[str]

    class Config:
        from_attributes = True  # for ORM compatibility
