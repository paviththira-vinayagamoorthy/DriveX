from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import require_admin
from app.models.user import User
from app.models.vehicle import Vehicle
from app.models.booking import Booking


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"],
)


@router.get("/admin")
def admin_dashboard(
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin),
):
    total_users = db.query(User).count()

    total_vehicles = db.query(Vehicle).count()

    total_bookings = db.query(Booking).count()

    pending_bookings = (
        db.query(Booking)
        .filter(Booking.status == "Pending")
        .count()
    )

    approved_bookings = (
        db.query(Booking)
        .filter(Booking.status == "Approved")
        .count()
    )

    completed_bookings = (
        db.query(Booking)
        .filter(Booking.status == "Completed")
        .count()
    )

    cancelled_bookings = (
        db.query(Booking)
        .filter(Booking.status == "Cancelled")
        .count()
    )

    available_vehicles = (
        db.query(Vehicle)
        .filter(Vehicle.status == "Available")
        .count()
    )

    rented_vehicles = (
        db.query(Vehicle)
        .filter(Vehicle.status == "Rented")
        .count()
    )

    return {
        "admin": {
            "id": admin.id,
            "full_name": admin.full_name,
            "email": admin.email,
            "role": admin.role,
        },
        "statistics": {
            "total_users": total_users,
            "total_vehicles": total_vehicles,
            "total_bookings": total_bookings,
            "pending_bookings": pending_bookings,
            "approved_bookings": approved_bookings,
            "completed_bookings": completed_bookings,
            "cancelled_bookings": cancelled_bookings,
            "available_vehicles": available_vehicles,
            "rented_vehicles": rented_vehicles,
        },
    }