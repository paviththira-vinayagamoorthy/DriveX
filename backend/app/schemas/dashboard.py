from pydantic import BaseModel


class CustomerDashboardResponse(BaseModel):

    total_bookings: int

    upcoming_bookings: int

    active_bookings: int

    completed_bookings: int

    cancelled_bookings: int


class AdminDashboardResponse(BaseModel):

    total_customers: int

    total_vehicles: int

    available_vehicles: int

    rented_vehicles: int

    maintenance_vehicles: int

    total_bookings: int

    pending_bookings: int

    confirmed_bookings: int

    active_bookings: int

    completed_bookings: int

    cancelled_bookings: int

    total_revenue: float