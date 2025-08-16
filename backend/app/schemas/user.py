from pydantic import BaseModel, EmailStr
from typing import Literal

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    organisation: str
    contact_number: str
    user_type: Literal["admin", "data_owner", "data_consumer"]

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    user_type: str

    class Config:
        from_attributes  = True
