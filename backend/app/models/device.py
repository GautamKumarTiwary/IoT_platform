from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.database.mysql import Base

class Device(Base):
    __tablename__ = "devices"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    device_id = Column(String(100), unique=True)
    description = Column(String(255))
    latitude = Column(Float)
    longitude = Column(Float)
    location = Column(String(255))
    data_type = Column(String(100))
    data_unit = Column(String(100))
    data_generation_frequency = Column(String(100))
    added_time = Column(String(100))
    added_by_user = Column(String(100))




# from sqlalchemy import Column, Integer, String, Float, ForeignKey
# from app.database.mysql import Base

# class Device(Base):
#     __tablename__ = "devices"

#     device_id = Column(String(100), primary_key=True, unique=True)
#     name = Column(String(100))
#     description = Column(String(255))
#     location = Column(String(255))
#     latitude = Column(Float)
#     longitude = Column(Float)
#     data_type = Column(String(100))
#     data_unit = Column(String(100))
#     data_generation_frequency = Column(String(100))
#     added_time = Column(String(100))
#     added_by_user = Column(Integer, ForeignKey("users.id"))  # ✅ This must be present
