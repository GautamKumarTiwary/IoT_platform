from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.user import UserCreate, UserLogin, UserOut
from app.models.user import User
from app.database.mysql import SessionLocal
from app.utils.auth import hash_password, verify_password, create_jwt_token
from app.utils.token_helper import verify_api_token
from app.models.token import APIToken

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/register", response_model=UserOut)
def register(user: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed = hash_password(user.password)
    new_user = User(
        name=user.name,
        email=user.email,
        password=hashed,
        organisation=user.organisation,
        contact_number=user.contact_number,
        user_type=user.user_type
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@router.post("/login")
def login(data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email).first()
    if not user or not verify_password(data.password, user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # ✅ Corrected: Include role while generating token
    token = create_jwt_token(user_id=user.id, role=user.user_type)
    return {"access_token": token, "token_type": "bearer"}

@router.post("/admin/create-user", response_model=UserOut)
def admin_create_user(user: UserCreate, token: str, db: Session = Depends(get_db)):
    user_id, role = verify_api_token(token, db)
    if role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can create users")

    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already exists")

    hashed = hash_password(user.password)
    new_user = User(
        name=user.name,
        email=user.email,
        password=hashed,
        organisation=user.organisation,
        contact_number=user.contact_number,
        user_type=user.user_type
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@router.delete("/admin/delete-user/{email}")
def admin_delete_user(email: str, token: str, db: Session = Depends(get_db)):
    admin_id, role = verify_api_token(token, db)
    if role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can delete users")

    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # ✅ Delete all associated API tokens
    db.query(APIToken).filter(APIToken.created_by == user.id).delete()
    db.delete(user)
    db.commit()

    return {"detail": "User deleted successfully"}
