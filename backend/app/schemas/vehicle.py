from datetime import datetime

from pydantic import BaseModel, Field


class VehicleCreate(BaseModel):

    name: str = Field(min_length=2)

    brand: str

    model: str

    manufacturing_year: int

    registration_number: str

    category: str

    transmission: str

    fuel_type: str

    seats: int = Field(gt=0)

    price_per_day: float = Field(gt=0)

    image_url: str | None = None

    mileage: float = Field(ge=0)

    color: str | None = None

    availability_status: str = "Available"

    vehicle_status: str = "Available"


class VehicleUpdate(BaseModel):

    name: str | None = None
    brand: str | None = None
    model: str | None = None
    manufacturing_year: int | None = None
    registration_number: str | None = None
    category: str | None = None
    transmission: str | None = None
    fuel_type: str | None = None
    seats: int | None = None
    price_per_day: float | None = None
    image_url: str | None = None
    mileage: float | None = None
    color: str | None = None
    availability_status: str | None = None
    vehicle_status: str | None = None


class VehicleResponse(VehicleCreate):

    id: int
    created_at: datetime

    model_config = {
        "from_attributes": True
    }