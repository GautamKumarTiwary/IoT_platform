from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from app.database.mysql import Base
import datetime

class APIToken(Base):
    __tablename__ = "api_tokens"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    token = Column(String(255), unique=True, index=True)
    created_by = Column(Integer, ForeignKey("users.id"))
    user_type = Column(String(50))  # ✅ New field to store role: "Admin", "Data Owner", etc.
    expires_at = Column(DateTime, default=datetime.datetime.utcnow)
