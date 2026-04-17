import React from "react";

import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminDashboard.css";
import NavBar from "./NavBar";


export default function AdminDashboard() {
  return (
    <div className="admin-wrapper">

    <NavBar></NavBar>

      {/* Dashboard Header */}
      <div className="container-fluid py-4">
        <h2 className="dashboard-title text-center mb-4">
          Welcome to Admin Dashboard
        </h2>

        {/* STAT CARDS */}
        <div className="row g-4">

          <div className="col-md-3">
            <div className="card stat-card bg-gradient-blue">
              <div className="card-body text-center">
                <h3>520</h3>
                <p>Total Employees</p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card stat-card bg-gradient-green">
              <div className="card-body text-center">
                <h3>35</h3>
                <p>Departments</p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card stat-card bg-gradient-orange">
              <div className="card-body text-center">
                <h3>48</h3>
                <p>New Hires</p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card stat-card bg-gradient-purple">
              <div className="card-body text-center">
                <h3>12</h3>
                <p>On Leave</p>
              </div>
            </div>
          </div>

        </div>

        {/* SECOND ROW */}
        <div className="row mt-5 g-4">

          {/* Recent Activity */}
          <div className="col-lg-6">
            <div className="card shadow dashboard-card">
              <div className="card-header bg-primary text-white">
                Recent Activity
              </div>
              <div className="card-body">
                <ul className="list-group list-group-flush">
                  <li className="list-group-item">✔️ New Employee Added</li>
                  <li className="list-group-item">📊 Monthly Report Generated</li>
                  <li className="list-group-item">📝 Employee Updated</li>
                  <li className="list-group-item">🚀 Promotion Approved</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Admin Info */}
          <div className="col-lg-6">
            <div className="card shadow dashboard-card">
              <div className="card-header bg-success text-white">
                Admin Info
              </div>
              <div className="card-body">
                <p><strong>Name:</strong> Admin</p>
                <p><strong>Email:</strong> admin@ems.com</p>
                <p><strong>Role:</strong> Admin</p>
                <p><strong>Last Login:</strong> Today --:-- AM</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
