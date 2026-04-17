import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./about.css";
import NavBar from "./NavBar";
import EmpNav from "./EmpNav";

const AboutUs = () => {
    let user=JSON.parse(localStorage.getItem("userinfo"))
  return (
    <div className="about-wrapper">
{
        user.role=="admin"?<NavBar></NavBar>:<EmpNav></EmpNav>
      }
      {/* HERO SECTION */}
      <section className="hero-section text-white text-center d-flex align-items-center">
        <div className="container fade-in">
          <h1 className="display-3 fw-bold">About Our EMS</h1>
          <p className="lead mt-3">
            Empowering Organizations Through Smart Workforce Management
          </p>
          <button className="btn btn-warning btn-lg mt-4 px-4 hero-btn">
            Explore More
          </button>
        </div>

        {/* Animated Shapes */}
        <div className="floating-shape shape1"></div>
        <div className="floating-shape shape2"></div>
      </section>


      {/* OUR STORY */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6 slide-left">
              <h2 className="fw-bold text-primary mb-4">Our Story</h2>
              <p className="text-muted">
                Our Employee Management System was built to simplify HR tasks,
                automate employee tracking, and boost productivity.
              </p>
              <p className="text-muted">
                We believe technology should empower teams and create seamless communication.
              </p>
            </div>

            <div className="col-md-6 text-center slide-right">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf"
                alt="Indian Corporate Team"
                className="img-fluid about-image shadow"
              />
            </div>

          </div>
        </div>
      </section>


      {/* TIMELINE */}
      <section className="py-5 timeline-section text-white text-center">
        <div className="container">
          <h2 className="fw-bold mb-5 fade-up">Our Journey</h2>

          <div className="row">
            <div className="col-md-4 mb-4 fade-up">
              <div className="timeline-card p-4">
                <h5>2023</h5>
                <p>Idea & Planning Stage</p>
              </div>
            </div>

            <div className="col-md-4 mb-4 fade-up">
              <div className="timeline-card p-4">
                <h5>2024</h5>
                <p>Development & Testing</p>
              </div>
            </div>

            <div className="col-md-4 mb-4 fade-up">
              <div className="timeline-card p-4">
                <h5>2025</h5>
                <p>Launch & Growth</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* STATS */}
      <section className="py-5 bg-dark text-white text-center">
        <div className="container">
          <div className="row">

            <div className="col-md-4 mb-4 stat-box">
              <h1 className="text-warning">500+</h1>
              <p>Employees Managed</p>
            </div>

            <div className="col-md-4 mb-4 stat-box">
              <h1 className="text-info">50+</h1>
              <p>Companies Using Our System</p>
            </div>

            <div className="col-md-4 mb-4 stat-box">
              <h1 className="text-success">99%</h1>
              <p>Client Satisfaction</p>
            </div>

          </div>
        </div>
      </section>


      {/* FEATURES */}
      <section className="py-5 features-section">
        <div className="container text-center">
          <h2 className="fw-bold mb-5 text-white">Key Features</h2>

          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="feature-card p-4">
                <h5>Employee Records</h5>
                <p>Securely manage employee profiles.</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="feature-card p-4">
                <h5>Attendance Tracking</h5>
                <p>Monitor leaves and attendance in real-time.</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="feature-card p-4">
                <h5>Performance Reports</h5>
                <p>Generate smart analytics reports.</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="text-center py-4 bg-secondary text-white">
        © {new Date().getFullYear()} Employee Management System
      </footer>

    </div>
  );
};

export default AboutUs;
