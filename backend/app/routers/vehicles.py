from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import require_admin
from app.models.user import User
from app.models.vehicle import Vehicle
from app.schemas.vehicle import (
    VehicleCreate,
    VehicleUpdate,
    VehicleResponse
)


router = APIRouter(
    prefix="/vehicles",
    tags=["Vehicles"]
)


@router.get(
    "/",
    response_model=list[VehicleResponse]
)
def get_vehicles(
    brand: str | None = None,
    category: str | None = None,
    transmission: str | None = None,
    fuel_type: str | None = None,
    min_price: float | None = Query(None, ge=0),
    max_price: float | None = Query(None, ge=0),
    seats: int | None = Query(None, gt=0),
    availability: str | None = None,
    db: Session = Depends(get_db)
):

    query = db.query(Vehicle)

    if brand:
        query = query.filter(
            Vehicle.brand.ilike(
                f"%{brand}%"
            )
        )

    if category:
        query = query.filter(
            Vehicle.category == category
        )

    if transmission:
        query = query.filter(
            Vehicle.transmission == transmission
        )

    if fuel_type:
        query = query.filter(
            Vehicle.fuel_type == fuel_type
        )

    if min_price is not None:
        query = query.filter(
            Vehicle.price_per_day >= min_price
        )

    if max_price is not None:
        query = query.filter(
            Vehicle.price_per_day <= max_price
        )

    if seats:
        query = query.filter(
            Vehicle.seats == seats
        )

    if availability:
        query = query.filter(
            Vehicle.availability_status == availability
        )

    return query.all()


@router.get(
    "/{vehicle_id}",
    response_model=VehicleResponse
)
def get_vehicle(
    vehicle_id: int,
    db: Session = Depends(get_db)
):

    vehicle = db.get(
        Vehicle,
        vehicle_id
    )

    if not vehicle:

        raise HTTPException(
            status_code=404,
            detail="Vehicle not found"
        )

    return vehicle


@router.post(
    "/",
    response_model=VehicleResponse,
    status_code=201
)
def create_vehicle(
    data: VehicleCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):

    existing = db.query(Vehicle).filter(
        Vehicle.registration_number ==
        data.registration_number
    ).first()

    if existing:

        raise HTTPException(
            status_code=400,
            detail="Registration number already exists"
        )

    vehicle = Vehicle(
        **data.model_dump()
    )

    db.add(vehicle)
    db.commit()
    db.refresh(vehicle)

    return vehicle


@router.put(
    "/{vehicle_id}",
    response_model=VehicleResponse
)
def update_vehicle(
    vehicle_id: int,
    data: VehicleUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):

    vehicle = db.get(
        Vehicle,
        vehicle_id
    )

    if not vehicle:

        raise HTTPException(
            status_code=404,
            detail="Vehicle not found"
        )

    update_data = data.model_dump(
        exclude_unset=True
    )

    for key, value in update_data.items():

        setattr(
            vehicle,
            key,
            value
        )

    db.commit()
    db.refresh(vehicle)

    return vehicle


@router.delete(
    "/{vehicle_id}"
)
def delete_vehicle(
    vehicle_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):

    vehicle = db.get(
        Vehicle,
        vehicle_id
    )

    if not vehicle:

        raise HTTPException(
            status_code=404,
            detail="Vehicle not found"
        )

    vehicle.vehicle_status = "Inactive"
    vehicle.availability_status = "Unavailable"

    db.commit()

    return {
        "message": "Vehicle deactivated successfully"
    }