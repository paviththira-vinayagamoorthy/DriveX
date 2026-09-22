from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies import (
    get_current_user,
    require_admin
)
from app.models.user import User
from app.schemas.user import (
    UserResponse,
    UserUpdate
)


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.get(
    "/me",
    response_model=UserResponse
)
def get_profile(
    current_user: User = Depends(get_current_user)
):

    return current_user


@router.put(
    "/me",
    response_model=UserResponse
)
def update_profile(
    data: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    update_data = data.model_dump(
        exclude_unset=True
    )

    for key, value in update_data.items():

        setattr(
            current_user,
            key,
            value
        )

    db.commit()
    db.refresh(current_user)

    return current_user


@router.get(
    "/",
    response_model=list[UserResponse]
)
def get_users(
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):

    return db.query(User).all()


@router.patch(
    "/{user_id}/status"
)
def update_user_status(
    user_id: int,
    active: bool,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):

    user = db.get(
        User,
        user_id
    )

    if not user:

        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    user.active = active

    db.commit()

    return {
        "message": "User status updated"
    }