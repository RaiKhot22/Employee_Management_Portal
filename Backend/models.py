from sqlalchemy import Column, Integer, String, DateTime
from database import Base
from datetime import datetime

class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)

    employee_id = Column(String, unique=True)
    employee_name = Column(String)
    email = Column(String)
    department = Column(String)
    phone_number = Column(String)
    joining_date = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)