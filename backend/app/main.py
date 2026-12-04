from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, engine

# Import models
from app.models.user import User
from app.models.vehicle import Vehicle
from app.models.booking import Booking

# Import routers
from app.routers import auth
from app.routers import users
from app.routers import vehicles
from app.routers import bookings
from app.routers import dashboard


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Vehicle Rental API",
    version="1.0.0",
)


# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in settings.frontend_url.split(",")
        if origin.strip()
    ] + (
        [
            "http://localhost:5173",
            "http://localhost:5174",
            "http://127.0.0.1:5173",
            "http://127.0.0.1:5174",
        ]
        if settings.frontend_url.startswith(("http://localhost", "http://127.0.0.1"))
        else []
    ),
    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# =========================
# ROUTERS
# =========================

app.include_router(
    auth.router,
    prefix="/api",
)

app.include_router(
    users.router,
    prefix="/api",
)

app.include_router(
    vehicles.router,
    prefix="/api",
)

app.include_router(
    bookings.router,
    prefix="/api",
)

app.include_router(
    dashboard.router,
    prefix="/api",
)


# =========================
# ROOT
# =========================

@app.get("/")
def root():
    return {
        "message": "Vehicle Rental API is running"
    }


@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "message": "Backend is running"
    }