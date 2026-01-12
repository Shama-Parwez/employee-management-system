import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeService from "../service/EmployeeService";

const UpdateEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    EmployeeService.getEmployeeById(id)
      .then((response) => {
        setEmployee(response.data);
      })
      .catch((error) => {
        console.error("Error fetching employee:", error);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const updateEmployee = (e) => {
    e.preventDefault();

    if (!employee.name || !employee.phone || !employee.email) {
      alert("⚠️ Please fill all fields before updating!");
      return;
    }

    EmployeeService.updateEmployee(employee, id)
      .then((response) => {
        console.log("Employee updated successfully!", response);
        alert("✅ Employee Updated Successfully!");
        navigate("/");
      })
      .catch((error) => {
        console.error("Error updating employee:", error);
        alert("❌ Something went wrong while updating!");
      });
  };

  return (
    <div className="container mt-5 p-4 shadow-lg rounded bg-white">
      <h2 className="text-center mb-4 text-info fw-bold">Update Employee</h2>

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
          <button
            onClick={updateEmployee}
            className="btn btn-primary px-4 me-2"
          >
            🔁 Update
          </button>
          <button
            onClick={() => navigate("/")}
            className="btn btn-danger px-4"
          >
            ❌ Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateEmployee;
