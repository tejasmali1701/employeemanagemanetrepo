import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./home.css";
import NavBar from "./NavBar";
import EmpNav from "./EmpNav";

const Home = () => {
    let user=JSON.parse(localStorage.getItem("userinfo"))
  const [employees, setEmployees] = useState(0);
  const [companies, setCompanies] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);
useEffect(() => {
  const targetEmployees = 500;
  const targetCompanies = 50;
  const targetSatisfaction = 95;

  const interval = setInterval(() => {
    setEmployees(prev => {
      if(prev < targetEmployees) return prev + 5;
      return targetEmployees;
    });
    setCompanies(prev => {
      if(prev < targetCompanies) return prev + 1;
      return targetCompanies;
    });
    setSatisfaction(prev => {
      if(prev < targetSatisfaction) return prev + 1;
      return targetSatisfaction;
    });

    // Stop interval if all reached
    if(
      employees >= targetEmployees &&
      companies >= targetCompanies &&
      satisfaction >= targetSatisfaction
    ) {
      clearInterval(interval);
    }

  }, 50);

  return () => clearInterval(interval);
}, [employees, companies, satisfaction]);

  return (
    <div className="home-wrapper">
{
        user.role=="admin"?<NavBar></NavBar>:<EmpNav></EmpNav>
      }
      {/* HERO SECTION */}
      <section className="hero-section text-white d-flex align-items-center justify-content-center">
        <div className="container text-center fade-in">
          <h1 className="display-3 fw-bold hero-title">
            Smart Employee Management System
          </h1>
          <p className="lead hero-text mt-4">
            Manage employees, track performance, and simplify HR operations — all in one platform.
          </p>
          <div className="mt-4 hero-buttons">
            <button className="btn btn-warning btn-lg me-3 hero-btn">
              Get Started
            </button>
            <button className="btn btn-outline-light btn-lg hero-btn">
              Learn More
            </button>
          </div>
        </div>

        {/* Floating Shapes */}
        <div className="floating-shape shape1"></div>
        <div className="floating-shape shape2"></div>
        <div className="floating-shape shape3"></div>
      </section>
{/* CAROUSEL SECTION */}
<section className="py-5 bg-light">
  <div className="container">

    <div
      id="emsCarousel"
      className="carousel slide carousel-fade shadow-lg rounded overflow-hidden"
      data-bs-ride="carousel"
    >

      {/* Indicators */}
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#emsCarousel" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#emsCarousel" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#emsCarousel" data-bs-slide-to="2"></button>
      </div>

      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <img
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df"
            className="d-block w-100 carousel-img"
            alt="office"
          />
          <div className="carousel-caption d-none d-md-block">
            <h3>Modern Work Environment</h3>
            <p>Manage your employees with smart automation tools.</p>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            className="d-block w-100 carousel-img"
            alt="team"
          />
          <div className="carousel-caption d-none d-md-block">
            <h3>Team Collaboration</h3>
            <p>Boost productivity with real-time tracking.</p>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
            className="d-block w-100 carousel-img"
            alt="analytics"
          />
          <div className="carousel-caption d-none d-md-block">
            <h3>Powerful Analytics</h3>
            <p>Generate smart reports and performance insights.</p>
          </div>
        </div>

      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#emsCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#emsCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  </div>
</section>

      {/* FEATURES */}
      <section className="py-5 features-section">
        <div className="container text-center">
          <h2 className="fw-bold mb-5 fade-up">Powerful Features</h2>
          <div className="row">
            <div className="col-md-4 mb-4 slide-left">
              <div className="card feature-card p-4 shadow border-0 h-100">
                <h4 className="text-success fw-bold">Employee Records</h4>
                <p className="text-muted">Store and manage employee data securely with easy access.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4 slide-up">
              <div className="card feature-card p-4 shadow border-0 h-100">
                <h4 className="text-info fw-bold">Attendance Tracking</h4>
                <p className="text-muted">Monitor attendance, leaves, and working hours in real-time.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4 slide-right">
              <div className="card feature-card p-4 shadow border-0 h-100">
                <h4 className="text-danger fw-bold">Performance Reports</h4>
                <p className="text-muted">Generate analytics and performance insights instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-5 stats-section text-white text-center">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4 stat-box fade-up">
              <h1 className="fw-bold">{employees}+</h1>
              <p>Employees Managed</p>
            </div>
            <div className="col-md-4 mb-4 stat-box fade-up">
              <h1 className="fw-bold">{companies}+</h1>
              <p>Companies</p>
            </div>
            <div className="col-md-4 mb-4 stat-box fade-up">
              <h1 className="fw-bold">{satisfaction}%</h1>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-5 why-us-section">
        <div className="container text-center fade-in">
          <h2 className="fw-bold mb-4">Why Choose Our EMS?</h2>
          <p className="lead text-muted mx-auto " style={{ maxWidth: "700px" }}>
            We combine simplicity, security, and powerful tools to help businesses grow efficiently.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-secondary text-white text-center py-3">
        <p className="mb-0">
          © {new Date().getFullYear()} Employee Management System | All Rights Reserved
        </p>
      </footer>
    </div>
  );
};

export default Home;
