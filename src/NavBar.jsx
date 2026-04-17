import React from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";

export default function NavBar() {
  let navigate=useNavigate();
  let logout=()=>{
    localStorage.removeItem("userinfo");
    navigate("/");
  }
  return (
    <nav className="navbar navbar-expand-lg custom-navbar sticky-top">
      <div className="container-fluid">

        {/* Animated Logo */}
        <Link className="navbar-brand logo-text" to="/home">
          EMS Dashboard
        </Link>

        <button
          className="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">

          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link to="/AdminDashboard" className="nav-link nav-animated">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/addemp" className="nav-link nav-animated">
                Add Employee
              </Link>
            </li>

            {/* <li className="nav-item">
              <Link to="/viewemp" className="nav-link nav-animated">
                View Employee
              </Link>
            </li> */}

            <li className="nav-item">
              <Link to="/services" className="nav-link nav-animated">
                Services
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/about" className="nav-link nav-animated">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/contact" className="nav-link nav-animated">
                Contact
              </Link>
            </li>

          </ul>

          {/* Search Bar */}
          <form className="d-flex search-box">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search..."
            />
            <button className="btn btn-search" type="submit">
              Search
            </button>
            <button type="button" class="btn btn-outline-danger ms-2" onClick={logout}>LogOut</button>
          </form>

        </div>
      </div>
    </nav>
  );
}
