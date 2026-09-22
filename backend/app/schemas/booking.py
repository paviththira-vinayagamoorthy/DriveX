from datetime import date, datetime

from pydantic import BaseModel


class BookingCreate(BaseModel):

    vehicle_id: int

    start_date: date

    end_date: date


class BookingUpdate(BaseModel):

    status: str


class BookingResponse(BaseModel):

    id: int
    customer_id: int
    vehicle_id: int
    start_date: date
    end_date: date
    number_of_days: int
    price_per_day: float
    total_amount: float
    status: str
    created_at: datetime

    model_config = {
        "from_attributes": True
    }