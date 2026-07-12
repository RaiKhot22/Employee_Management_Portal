from pydantic import BaseModel, EmailStr

class EmployeeCreate(BaseModel):
    employee_id: str
    employee_name: str
    email: EmailStr
    department: str
    phone_number: str
    joining_date: str


class EmployeeResponse(EmployeeCreate):
    id: int

    class Config:
        from_attributes = True