import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./contact.css";
import NavBar from "./NavBar";
import EmpNav from "./EmpNav";

const Contact = () => {
      let user=JSON.parse(localStorage.getItem("userinfo"))

  return (
    <div className="contact-wrapper">
{
        user.role=="admin"?<NavBar></NavBar>:<EmpNav></EmpNav>
      }
      {/* HERO SECTION */}
      <section className="contact-hero text-white text-center d-flex align-items-center">
        <div className="container">
          <h1 className="display-4 fw-bold fade-in">Get In Touch</h1>
          <p className="lead fade-in-delay">
            We'd love to hear from you. Send us a message!
          </p>
        </div>

        {/* Floating Shapes */}
        <div className="floating shape1"></div>
        <div className="floating shape2"></div>
      </section>


      {/* CONTACT SECTION */}
      <section className="py-5 contact-section">
        <div className="container">
          <div className="row g-4 align-items-center">

            {/* LEFT IMAGE */}
            <div className="col-md-5 text-center slide-left">
           <img
  src="https://images.unsplash.com/photo-1587614382346-4ec70e388b28"
  alt="Customer Support"
  className="img-fluid contact-image rounded shadow"
/>



            </div>

            {/* CONTACT FORM */}
            <div className="col-md-7 slide-right">
              <div className="p-4 shadow-lg rounded contact-card">
                <h3 className="mb-4 text-primary fw-bold">Send Message</h3>

                <form>
                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control custom-input"
                      placeholder="Full Name"
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="email"
                      className="form-control custom-input"
                      placeholder="Email Address"
                    />
                  </div>

                  <div className="mb-3">
                    <textarea
                      className="form-control custom-input"
                      rows="4"
                      placeholder="Write your message..."
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-gradient w-100">
                    Send Message 🚀
                  </button>
                </form>
              </div>
            </div>

          </div>

          {/* CONTACT INFO CARDS */}
          <div className="row mt-5 text-center fade-up">

            <div className="col-md-4 mb-4">
              <div className="info-card p-4 shadow">
                <h5>📍 Address</h5>
                <p>32B tech Street, Pune City</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="info-card p-4 shadow">
                <h5>📞 Phone</h5>
                <p>+91 9123456789</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="info-card p-4 shadow">
                <h5>📧 Email</h5>
                <p>tejas@emsystem.com</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-dark text-white text-center py-3">
        © {new Date().getFullYear()} Employee Management System
      </footer>

    </div>
  );
};

export default Contact;
