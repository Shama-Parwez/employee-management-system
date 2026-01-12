import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeService from '../service/EmployeeService';

const EmployeeList = () => {
    const [loading, setLoading] = useState(true);
    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await EmployeeService.getEmployees(); // ✅ plural
                setEmployees(response.data);
            } catch (error) {
                console.log("Error fetching employees:", error);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    const deleteEmployee = (e, id) => {
        e.preventDefault();
        EmployeeService.deleteEmployeeById(id)
            .then(() => {
                setEmployees((prev) =>
                    prev.filter((employee) => employee.id !== id)
                );
            })
            .catch((error) => console.log("Error deleting employee:", error));
    };

    const editEmployee = (e, id) => {
        e.preventDefault();
        navigate(`/editEmployee/${id}`);
    };

    return (
  <div className="container mt-5">
    <div className="card shadow-lg border-0">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <h4 className="mb-0">Employee List</h4>
        <button
          className="btn btn-light fw-bold"
          onClick={() => navigate("/addEmployee")}
        >
          + Add Employee
        </button>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover table-striped align-middle">
            <thead className="table-primary">
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>
            {!loading && (
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.name}</td>
                    <td>{employee.phone}</td>
                    <td>{employee.email}</td>
                    <td>
                      <button
                        className="btn btn-success btn-sm m-1"
                        onClick={(e) => editEmployee(e, employee.id)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm m-1"
                        onClick={(e) => deleteEmployee(e, employee.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>
      </div>
    </div>
  </div>
);

};

export default EmployeeList;
