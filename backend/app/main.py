from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware  # ✅ Required import
from app.routes import user_route, device_route, token_route, data_route
from app.database.mysql import Base, engine
from app.models import user, device, token

# ✅ Create tables
Base.metadata.create_all(bind=engine)

# ✅ FastAPI app instance
app = FastAPI(
    title="IoT Dashboard API",
    description="Multi-user-based device and data management platform",
    version="1.0.0"
)

# ✅ CORS setup
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://your-frontend-domain.com"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Register routers
app.include_router(user_route.router, prefix="/user", tags=["Authentication Authorization"])
app.include_router(token_route.router, prefix="/api", tags=["API Token"])
app.include_router(device_route.router, prefix="/devices", tags=["Devices"])
app.include_router(data_route.router, prefix="/data", tags=["Data"])
