from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import (
    get_current_user,
    require_admin
)
from app.models.booking import Booking
from app.models.user import User
from app.models.vehicle import Vehicle
from app.schemas.booking import (
    BookingCreate,
    BookingUpdate,
    BookingResponse
)


router = APIRouter(
    prefix="/bookings",
    tags=["Bookings"]
)


@router.post(
    "/",
    response_model=BookingResponse,
    status_code=201
)
def create_booking(
    data: BookingCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    if data.start_date >= data.end_date:

        raise HTTPException(
            status_code=400,
            detail="End date must be after start date"
        )

    if data.start_date < date.today():

        raise HTTPException(
            status_code=400,
            detail="Start date cannot be in the past"
        )

    vehicle = db.get(
        Vehicle,
        data.vehicle_id
    )

    if not vehicle:

        raise HTTPException(
            status_code=404,
            detail="Vehicle not found"
        )

    if vehicle.vehicle_status != "Available":

        raise HTTPException(
            status_code=400,
            detail="Vehicle is not available"
        )

    overlapping = db.query(Booking).filter(
        Booking.vehicle_id == data.vehicle_id,
        Booking.status.in_([
            "Pending",
            "Confirmed",
            "Active"
        ]),
        Booking.start_date < data.end_date,
        Booking.end_date > data.start_date
    ).first()

    if overlapping:

        raise HTTPException(
            status_code=409,
            detail="Vehicle is already booked for selected dates"
        )

    number_of_days = (
        data.end_date - data.start_date
    ).days

    total_amount = (
        number_of_days *
        vehicle.price_per_day
    )

    booking = Booking(
        customer_id=current_user.id,
        vehicle_id=vehicle.id,
        start_date=data.start_date,
        end_date=data.end_date,
        number_of_days=number_of_days,
        price_per_day=vehicle.price_per_day,
        total_amount=total_amount,
        status="Pending"
    )

    db.add(booking)
    db.commit()
    db.refresh(booking)

    return booking


@router.get(
    "/my",
    response_model=list[BookingResponse]
)
def my_bookings(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    return db.query(Booking).filter(
        Booking.customer_id ==
        current_user.id
    ).all()


@router.get(
    "/{booking_id}",
    response_model=BookingResponse
)
def get_booking(
    booking_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    booking = db.get(
        Booking,
        booking_id
    )

    if not booking:

        raise HTTPException(
            status_code=404,
            detail="Booking not found"
        )

    if (
        booking.customer_id != current_user.id
        and current_user.role != "admin"
    ):

        raise HTTPException(
            status_code=403,
            detail="You cannot access this booking"
        )

    return booking


@router.patch(
    "/{booking_id}/cancel"
)
def cancel_booking(
    booking_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    booking = db.get(
        Booking,
        booking_id
    )

    if not booking:

        raise HTTPException(
            status_code=404,
            detail="Booking not found"
        )

    if booking.customer_id != current_user.id:

        raise HTTPException(
            status_code=403,
            detail="Not your booking"
        )

    if booking.status not in [
        "Pending",
        "Confirmed"
    ]:

        raise HTTPException(
            status_code=400,
            detail="Booking cannot be cancelled"
        )

    booking.status = "Cancelled"

    db.commit()

    return {
        "message": "Booking cancelled successfully"
    }


@router.get(
    "/admin/all",
    response_model=list[BookingResponse]
)
def all_bookings(
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):

    return db.query(Booking).all()


@router.patch(
    "/admin/{booking_id}",
    response_model=BookingResponse
)
def update_booking(
    booking_id: int,
    data: BookingUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):

    allowed_statuses = [
        "Pending",
        "Confirmed",
        "Active",
        "Completed",
        "Cancelled"
    ]

    if data.status not in allowed_statuses:

        raise HTTPException(
            status_code=400,
            detail="Invalid booking status"
        )

    booking = db.get(
        Booking,
        booking_id
    )

    if not booking:

        raise HTTPException(
            status_code=404,
            detail="Booking not found"
        )

    booking.status = data.status

    db.commit()
    db.refresh(booking)

    return booking