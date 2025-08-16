# models/data.py
from sqlalchemy import Column, String, Float, DateTime
from datetime import datetime
from app.database.mysql import Base

class IoTData(Base):
    __tablename__ = "iotdata"
    device_id = Column(String, primary_key=True)
    measurement = Column(String)
    value = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)
