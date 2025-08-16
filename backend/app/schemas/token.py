from pydantic import BaseModel
from enum import Enum
from pydantic import BaseModel
from datetime import datetime

class TokenValidity(str, Enum):
    one_hour = "1h"
    two_hours = "2h"
    four_hours = "4h"
    six_hours = "6h"
    twelve_hours = "12h"
    one_day = "1d"
    one_week = "1w"
    one_month = "1m"

class TokenCreate(BaseModel):
    name: str
    duration: TokenValidity

class DataOut(BaseModel):
    timestamp: datetime
    value: float
    measurement: str
    device_id: str


class TokenOut(BaseModel):
    id: int
    name: str
    token: str
    expires_at: datetime

    class Config:
        from_attributes  = True



