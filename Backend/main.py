from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import SessionLocal, engine
from models import Employee
from schemas import EmployeeCreate
from database import Base

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# CREATE
@app.post("/employees")
def create_employee(employee: EmployeeCreate):

    db = SessionLocal()

    new_employee = Employee(
        employee_id=employee.employee_id,
        employee_name=employee.employee_name,
        email=employee.email,
        department=employee.department,
        phone_number=employee.phone_number,
        joining_date=employee.joining_date
    )

    db.add(new_employee)
    db.commit()
    db.refresh(new_employee)

    return new_employee


# GET ALL
@app.get("/employees")
def get_employees():

    db = SessionLocal()

    employees = db.query(Employee).all()

    return employees


# GET ONE
@app.get("/employees/{employee_id}")
def get_employee(employee_id: int):

    db = SessionLocal()

    employee = db.query(Employee).filter(
        Employee.id == employee_id
    ).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return employee


# UPDATE
@app.put("/employees/{employee_id}")
def update_employee(employee_id: int, data: EmployeeCreate):

    db = SessionLocal()

    employee = db.query(Employee).filter(
        Employee.id == employee_id
    ).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    employee.employee_id = data.employee_id
    employee.employee_name = data.employee_name
    employee.email = data.email
    employee.department = data.department
    employee.phone_number = data.phone_number
    employee.joining_date = data.joining_date

    db.commit()

    return {"message": "Employee Updated"}


# DELETE
@app.delete("/employees/{employee_id}")
def delete_employee(employee_id: int):

    db = SessionLocal()

    employee = db.query(Employee).filter(
        Employee.id == employee_id
    ).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    db.delete(employee)
    db.commit()

    return {"message": "Employee Deleted"}