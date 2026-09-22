from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):

    full_name: str = Field(
        min_length=2,
        max_length=100
    )

    email: EmailStr

    phone: str | None = None

    password: str = Field(
        min_length=6
    )


class UserLogin(BaseModel):

    email: EmailStr

    password: str


class UserUpdate(BaseModel):

    full_name: str | None = Field(
        default=None,
        min_length=2
    )

    phone: str | None = None


class UserResponse(BaseModel):

    id: int
    full_name: str
    email: EmailStr
    phone: str | None
    role: str
    active: bool
    created_at: datetime

    model_config = {
        "from_attributes": True
    }