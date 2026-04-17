import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./EmployeeDashboard.css";
import EmpNav from "./EmpNav";  


export default function EmployeeDashboard() {

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredEmployees, setFilteredEmployees] = useState([]);

  // Fetch Employees
  useEffect(() => {
    axios.get("http://localhost:8080/findall")
      .then(res => {
        setEmployees(res.data);
        setFilteredEmployees(res.data);
      })
      .catch(() => alert("Error fetching employees"));
  }, []);

  // Search Function
  const handleSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    setSearch(keyword);

    const filtered = employees.filter(emp =>
      emp.fname.toLowerCase().includes(keyword) ||
      emp.lname.toLowerCase().includes(keyword) ||
      emp.department.toLowerCase().includes(keyword) ||
      emp.designation.toLowerCase().includes(keyword)
    );

    setFilteredEmployees(filtered);
  };

  return (
    <div className="employee-dashboard">
      
      <EmpNav /> 

      <div className="container py-4">

        {/* Dashboard Title */}
        <h2 className="text-center dashboard-title mb-4">
          Employee Dashboard
        </h2>

        {/* Search Bar */}
        <div className="row mb-4 justify-content-center">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control search-input"
              placeholder="Search by name, department or designation..."
              value={search}
              onChange={handleSearch}
            />
          </div>
        </div>

        {/* Employee Cards */}
        <div className="row g-4">

          {filteredEmployees.length > 0 ? (
            filteredEmployees.map(emp => (
              <div key={emp.empid} className="col-md-3 col-sm-6">

                <div className="card employee-card shadow-lg h-100">

                  <img
                    src={emp.profile}
                    className="card-img-top employee-img"
                    alt="profile"
                  />

                  <div className="card-body text-center">

                    <h5 className="card-title text-primary">
                      {emp.fname} {emp.lname}
                    </h5>

                    <p className="mb-1"><strong>Department:</strong> {emp.department}</p>
                    <p className="mb-1"><strong>Designation:</strong> {emp.designation}</p>
                    <p className="mb-1"><strong>Email:</strong> {emp.email}</p>
                    <p className="mb-1"><strong>Contact:</strong> {emp.contact}</p>
<p className="mb-1"><strong>Contact:</strong> {emp.empid}</p>
                    <span className={`badge ${emp.status === "Active" ? "bg-success" : "bg-danger"}`}>
                      {emp.status}
                    </span>

                  </div>
                </div>

              </div>
            ))
          ) : (
            <h5 className="text-center text-danger mt-4">
              No employees found
            </h5>
          )}

        </div>

      </div>

    </div>
  );
}
