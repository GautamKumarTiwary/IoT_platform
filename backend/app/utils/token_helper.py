import secrets
from datetime import datetime, timedelta
from fastapi import HTTPException, Request
from jose import jwt, JWTError
from sqlalchemy.orm import Session
from app.models.token import APIToken
from app.models.user import User
from app.config import settings

DURATION_MAP = {
    "1h": timedelta(hours=1),
    "2h": timedelta(hours=2),
    "4h": timedelta(hours=4),
    "6h": timedelta(hours=6),
    "12h": timedelta(hours=12),
    "1d": timedelta(days=1),
    "1w": timedelta(weeks=1),
    "1m": timedelta(days=30)
}

def generate_token_string() -> str:
    return secrets.token_hex(32)

def get_expiry_time(duration: str) -> datetime:
    if duration not in DURATION_MAP:
        raise HTTPException(status_code=400, detail="Invalid token duration")
    return datetime.utcnow() + DURATION_MAP[duration]

def get_token(request: Request) -> str:
    auth_header = request.headers.get("authorization")
    query_token = request.query_params.get("token")

    if auth_header and auth_header.startswith("Bearer "):
        return auth_header.split(" ")[1]
    elif query_token:
        return query_token
    else:
        raise HTTPException(status_code=401, detail="No token provided")

def verify_api_token(token: str, db: Session) -> tuple[int, str]:
    print(f"🔐 Incoming token: {token}")

    try:
        payload = jwt.decode(token, settings.JWT_SECRET_KEY, algorithms=[settings.JWT_ALGORITHM])
        print("✅ JWT decoded successfully")
        user_id = payload.get("user_id")
        role = payload.get("role")
        if user_id and role:
            return user_id, role
        else:
            print("❌ JWT payload missing 'user_id' or 'role'")
    except JWTError as e:
        print(f"❌ JWT decode failed: {str(e)}")

    token_obj = db.query(APIToken).filter(APIToken.token == token).first()
    if token_obj:
        if token_obj.expires_at < datetime.utcnow():
            raise HTTPException(status_code=401, detail="API token has expired")

        user = db.query(User).filter(User.id == token_obj.created_by).first()
        if user:
            print("✅ API Token Valid")
            return user.id, user.user_type
        else:
            raise HTTPException(status_code=404, detail="User not found for this API token")

    print("❌ API Token not found in DB")
    raise HTTPException(status_code=401, detail="Invalid token (neither valid JWT nor API token)")
