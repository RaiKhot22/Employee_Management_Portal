# Employee Management Portal

## Project Overview

The Employee Management Portal is a full-stack web application developed using React, FastAPI, SQLAlchemy, and PostgreSQL. The application provides complete CRUD functionality for managing employee records, including employee registration, viewing employee details, updating employee information, and deleting employee records.

## Tech Stack

### Frontend
- React
- Axios
- Vite

### Backend
- FastAPI
- SQLAlchemy
- Pydantic

### Database
- PostgreSQL

## Features

- Add Employee
- View Employee List
- Update Employee Details
- Delete Employee
- REST APIs
- Swagger API Documentation
- PostgreSQL Database Integration

## Backend Setup

```bash
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

## Frontend Setup

```bash
npm install
npm run dev
```

## API Documentation

http://127.0.0.1:8000/docs

## Database

PostgreSQL database used:
- Database Name: employee_db
- Port: 5432

## CRUD Operations

- Create Employee
- Read Employee
- Update Employee
- Delete Employee


## Screenshots

### Employee Registration Form
![Employee_registration_Form](screenshots/employee_registration_form.png)

### Employee List
![Employee_List](screenshots/Employee_list.png)

### Add Employee
![Add_Employee](screenshots/add_employee_success.png)

### Update Employee
![Update_Employee](screenshots/update_employee_success.png)

### Delete Employee
![Delete_Employee](screenshots/delete_employee_success.png)

### Swagger API Documentation
![Swagger_Docs](screenshots/Swagger_docs.png)