from pwdlib import PasswordHash

from app.config import settings
from app.database import SessionLocal

# Import all models before using SQLAlchemy
from app.models.user import User
from app.models.vehicle import Vehicle
from app.models.booking import Booking


password_hash = PasswordHash.recommended()

db = SessionLocal()

try:
    existing_admin = db.query(User).filter(
        User.email == settings.admin_email
    ).first()

    if existing_admin:
        print("Admin already exists.")

    else:
        admin = User(
            full_name="System Administrator",
            email=settings.admin_email,
            phone="0770000000",
            hashed_password=password_hash.hash(
                settings.admin_password
            ),
            role="admin",
            active=True,
        )

        db.add(admin)
        db.commit()

        print("Admin created successfully.")

finally:
    db.close()