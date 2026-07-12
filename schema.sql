CREATE TABLE employee (
    id SERIAL PRIMARY KEY,
    employee_id VARCHAR(50),
    employee_name VARCHAR(100),
    email VARCHAR(100),
    department VARCHAR(100),
    phone_number VARCHAR(20),
    joining_date DATE
);