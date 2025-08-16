from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.token import TokenCreate, TokenOut
from app.models.token import APIToken
from app.models.user import User
from app.utils.token_helper import generate_token_string, get_expiry_time, verify_api_token
from app.database.mysql import SessionLocal
from datetime import datetime
from jose import jwt
from app.config import settings  # ✅ Use settings from .env

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/create", response_model=TokenOut)
def create_token(token_data: TokenCreate, token: str, db: Session = Depends(get_db)):
    from jose import JWTError
    from app.utils.token_helper import verify_api_token

    user_id = None
    role = None

    # Try JWT first
    try:
        payload = jwt.decode(
            token,
            settings.JWT_SECRET_KEY,
            algorithms=[settings.JWT_ALGORITHM]
        )
        user_id = payload.get("user_id") or payload.get("sub")
        role = payload.get("role")
    except JWTError:
        # If not JWT, try API token from DB
        try:
            user_id, role = verify_api_token(token, db)
        except HTTPException:
            raise HTTPException(status_code=401, detail="Invalid token")

    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = db.query(User).filter(User.id == int(user_id)).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    api_token_str = generate_token_string()
    expiry = get_expiry_time(token_data.duration)

    new_token = APIToken(
        name=token_data.name,
        token=api_token_str,
        created_by=user.id,
        user_type=user.user_type,
        expires_at=expiry
    )
    db.add(new_token)
    db.commit()
    db.refresh(new_token)
    return new_token

@router.get("/list", response_model=list[TokenOut])
def list_tokens(token: str, db: Session = Depends(get_db)):
    user_id, _ = verify_api_token(token, db)
    now = datetime.utcnow()
    return db.query(APIToken).filter(
        APIToken.created_by == user_id,  # ✅ Matches only current user
        APIToken.expires_at > now         # ✅ Filters expired tokens
    ).all()

@router.delete("/delete/{token_id}")
def delete_token(token_id: int, token: str, db: Session = Depends(get_db)):
    user_id, _ = verify_api_token(token, db)
    db_token = db.query(APIToken).filter(APIToken.id == token_id).first()
    if not db_token or db_token.created_by != user_id:
        raise HTTPException(status_code=404, detail="Token not found or not allowed")
    db.delete(db_token)
    db.commit()
    return {"detail": "Token deleted"}
