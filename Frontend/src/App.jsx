import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    employee_id: "",
    employee_name: "",
    email: "",
    department: "",
    phone_number: "",
    joining_date: "",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get(`${API_URL}/employees`);
    setEmployees(res.data);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      employee_id: "",
      employee_name: "",
      email: "",
      department: "",
      phone_number: "",
      joining_date: "",
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(
        `${API_URL}/employees/${editingId}`,
        formData
      );
      alert("Employee Updated");
    } else {
      await axios.post(
        `${API_URL}/employees`,
        formData
      );
      alert("Employee Added");
    }

    fetchEmployees();
    resetForm();
  };

  const handleEdit = (employee) => {
    setEditingId(employee.id);

    setFormData({
      employee_id: employee.employee_id,
      employee_name: employee.employee_name,
      email: employee.email,
      department: employee.department,
      phone_number: employee.phone_number,
      joining_date: employee.joining_date,
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/employees/${id}`);
    alert("Employee Deleted");
    fetchEmployees();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Employee Management Portal</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="employee_id"
          placeholder="Employee ID"
          value={formData.employee_id}
          onChange={handleChange}
          required
        />

        <input
          name="employee_name"
          placeholder="Employee Name"
          value={formData.employee_name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <input
          name="phone_number"
          placeholder="Phone Number"
          value={formData.phone_number}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="joining_date"
          value={formData.joining_date}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <button type="submit">
          {editingId ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      <hr />

      <h2>Employee List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Phone</th>
            <th>Joining Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.employee_id}</td>
              <td>{emp.employee_name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.phone_number}</td>
              <td>{emp.joining_date}</td>

              <td>
                <button
                  onClick={() => handleEdit(emp)}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;