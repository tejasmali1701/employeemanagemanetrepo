import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./services.css";
import NavBar from "./NavBar";
import EmpNav from "./EmpNav";

const Services = () => {
    let user=JSON.parse(localStorage.getItem("userinfo"))
  return (
    <div className="services-page">
{
        user.role=="admin"?<NavBar></NavBar>:<EmpNav></EmpNav>
      }
      {/* HERO SECTION */}
      <section className="services-hero d-flex align-items-center text-white text-center">
        <div className="container">
          <h1 className="display-3 fw-bold fade-in">
            Our Smart Services
          </h1>
          <p className="lead mt-3 fade-in-delay">
            Powerful HR solutions designed for modern businesses.
          </p>
        </div>

        {/* Floating Shapes */}
        <div className="floating-shape shape1"></div>
        <div className="floating-shape shape2"></div>
      </section>


      {/* SERVICES CARDS */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">

            <div className="col-md-4">
              <div className="service-card text-center p-4 shadow-lg">
                <div className="service-icon mb-3">👨‍💼</div>
                <h4 className="fw-bold">Employee Management</h4>
                <p>
                  Add, update, and manage employee records securely and efficiently.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card text-center p-4 shadow-lg">
                <div className="service-icon mb-3">⏰</div>
                <h4 className="fw-bold">Attendance System</h4>
                <p>
                  Real-time attendance tracking with automated reporting.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card text-center p-4 shadow-lg">
                <div className="service-icon mb-3">📊</div>
                <h4 className="fw-bold">Performance Analytics</h4>
                <p>
                  Get detailed insights and reports to improve productivity.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* PROCESS SECTION */}
      <section className="process-section text-white text-center py-5">
        <div className="container">
          <h2 className="fw-bold mb-5">How It Works</h2>

          <div className="row">

            <div className="col-md-4 process-step">
              <h3>1️⃣</h3>
              <h5>Register Company</h5>
            </div>

            <div className="col-md-4 process-step">
              <h3>2️⃣</h3>
              <h5>Add Employees</h5>
            </div>

            <div className="col-md-4 process-step">
              <h3>3️⃣</h3>
              <h5>Track & Analyze</h5>
            </div>

          </div>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">
          © {new Date().getFullYear()} Employee Management System | Services
        </p>
      </footer>

    </div>
  );
};

export default Services;
