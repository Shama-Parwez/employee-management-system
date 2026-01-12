import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../service/EmployeeService";

const AddEmployee = () => {
  const [employee, setEmployee] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const saveEmployee = (e) => {
    e.preventDefault();

    if (!employee.name || !employee.phone || !employee.email) {
      alert("⚠️ Please fill in all fields!");
      return;
    }

    EmployeeService.saveEmployee(employee)
      .then((response) => {
        console.log("Employee saved successfully!", response);
        alert("✅ Employee Added Successfully!");
        navigate("/");
      })
      .catch((error) => {
        console.error("Error saving employee:", error);
        alert("❌ Something went wrong while saving employee!");
      });
  };

  const reset = (e) => {
    e.preventDefault();
    setEmployee({
      name: "",
      phone: "",
      email: "",
    });
  };

  return (
    <div className="container mt-5 p-4 shadow-lg rounded bg-white">
      <h2 className="text-center mb-4 text-primary fw-bold">Add New Employee</h2>

      <form>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={employee.name}
            onChange={handleChange}
            placeholder="Enter employee name"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input
            type="number"
            className="form-control"
            name="phone"
            value={employee.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={employee.email}
            onChange={handleChange}
            placeholder="Enter email address"
          />
        </div>

        <div className="text-center mt-4">
          <button onClick={saveEmployee} className="btn btn-success px-4 me-2">
            💾 Save
          </button>
          <button onClick={reset} className="btn btn-warning px-4 me-2">
            🔄 Clear
          </button>
          <button onClick={() => navigate("/")} className="btn btn-danger px-4">
            ❌ Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEmployee;
