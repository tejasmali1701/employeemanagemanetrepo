import React, { useEffect, useState } from 'react'
import './addEmployee.css'
import axios from 'axios';
export default function Addemployee() {
 
  
  let [fname, setFname] = useState("");
  let [mname, setMname] = useState("");
  let [lname, setLname] = useState("");
  let [gender, setGender] = useState("");
  let [email, setEmail] = useState("");
  let [dob, setDob] = useState("");
  let [contact, setContact] = useState("");
  let [adhar, setAdhar] = useState("");
  let [pan, setPan] = useState("");
  let [address, setAddress] = useState("");
  let [exp, setExp] = useState("");
  let [salary, setSalary] = useState(0.0);
  let [joining, setJoining] = useState("");
  let [department, setDepartment] = useState("");
  let [designation, setDesignation] = useState("");
  let [reportmanager, setReportmanager] = useState("");
  let [status, setStatus] = useState("");
  let [worklocation, setWorkLocation] = useState("");
    let[profile,setProfile]=useState("A");
    let handleprofile=(event)=>{
        let file=event.target.files[0];
        let filepath=`./img/${file.name}`;
        setProfile(filepath);
    }
    let addemp=(event)=>{ 
    // let dobString = `${dob.year}-${dob.month}-${dob.day}`; // YYYY-MM-DD format
    // let joiningDateString = `${joining.year}-${joining.month}-${joining.day}`;
    event.preventDefault();
    let employee = {
      fname, mname, lname, email, gender,
      dob, contact, adhar, pan, address, profile, exp,
      salary,  joining, department, designation, reportmanager, status, worklocation
    };
    console.log(employee);
  
    axios.post("http://localhost:8080/addemp", employee)
      .then((response) => {
        if (response.data === "employee data added") {
          alert(response.data);
        }
      })
      .catch((error) => {
        console.log(error);
        alert("Error in data operation");
      });}
  return (
   <div className="add-employee-wrapper">
      <div className="container py-5">
        <div className="card shadow animated-card">
          <div className="card-body">
            <h3 className="text-center mb-4 text-gradient">Add New Employee</h3>
            <form onSubmit={addemp}>
              {/* Personal Details */}
              <h5 className="mb-3 text-primary">Personal Details</h5>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <input type="text" className="form-control animated-input" placeholder="First Name" onChange={(e) => setFname(e.target.value)}/>
                </div>
                <div className="col-md-4 mb-3">
                  <input type="text" className="form-control animated-input" placeholder="Middle Name" onChange={(e) => setMname(e.target.value)}/>
              </div>
                <div className="col-md-4 mb-3">
                  <input type="text" className="form-control animated-input" placeholder="Last Name" onChange={(e) => setLname(e.target.value)}/>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <select className="form-control animated-input"  onChange={(e) => setGender(e.target.value)} >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div className="col-md-4 mb-3">
                  <input type="email" className="form-control animated-input" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="col-md-4 mb-3">
                  <input type="date" className="form-control animated-input" onChange={(e) => setDob(e.target.value)} />
                </div>
              </div>
 {/* <div className="row"> }
  <div className="col-md-4 mb-3">
    <label className="form-label">Date of Birth</label>
    <div className="d-flex gap-2">
      {/* Day }
      <select className="form-control animated-input" onChange={(e) => setDob(prev => ({...prev, day: e.target.value}))} >
        <option value="">Day</option>
        {Array.from({length: 31}, (_, i) => i + 1).map(day => (
          <option key={day} value={day}>{day}</option>
        ))}
      </select>

      {/* Month }
      <select className="form-control animated-input" onChange={(e) => setDob(prev => ({...prev, month: e.target.value}))} >
        <option value="">Month</option>
        {[
          "Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ].map((month, idx) => (
          <option key={idx} value={idx+1}>{month}</option>
        ))}
      </select>

      Year
      <select className="form-control animated-input"  onChange={(e) => setDob(prev => ({...prev, year: e.target.value}))} >
        <option value="">Year</option>
        {Array.from({length: 100}, (_, i) => new Date().getFullYear() - i).map(year => (
          <option key={year} value={year}>{year}</option>
        ))}
      </select>
    </div>
    <small className="text-muted">Select Day, Month, Year</small>
  </div>
</div> */}

              <div className="row">
                <div className="col-md-4 mb-3">
                  <input type="text" className="form-control animated-input" placeholder="Contact Number" onChange={(e) => setContact(e.target.value)} />
                </div>
                <div className="col-md-4 mb-3">
                  <input type="text" className="form-control animated-input" placeholder="Aadhar Number" onChange={(e) => setAdhar(e.target.value)}/>
                </div>
                <div className="col-md-4 mb-3">
                  <input type="text" className="form-control animated-input" placeholder="PAN Number"  onChange={(e) => setPan(e.target.value)}/>
                </div>
              </div>

              <div className="mb-3">
                <textarea className="form-control animated-input" rows="2" placeholder="Address" onChange={(e) => setAddress(e.target.value)}></textarea>
              </div>

              {/* Professional Details */}
              <h5 className="mt-4 mb-3 text-primary">Professional Details</h5>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <input type="number" className="form-control animated-input" placeholder="Experience (Years)" onChange={(e) => setExp(e.target.value)} />
                </div>
                <div className="col-md-4 mb-3">
                  <input type="number" className="form-control animated-input" placeholder="Salary" onChange={(e) => setSalary(e.target.value)} />
                </div>
                <div className="col-md-4 mb-3">
                    <input type="date" className="form-control animated-input"   onChange={(e) => setJoining(e.target.value)}/>
                </div>
              </div>
{/* <div className="row"> }
  <div className="col-md-4 mb-3">
    <label className="form-label">Joining Date</label>
    <div className="d-flex gap-2">
      {/* Day }
      <select className="form-control animated-input" onChange={(e) => setJoining(prev => ({ ...prev, day: e.target.value }))}>
        <option value="">Day</option>
        {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
          <option key={day} value={day}>{day}</option>
        ))}
      </select>

      {/* Month }
      <select className="form-control animated-input" onChange={(e) => setJoining(prev => ({ ...prev, month: e.target.value }))}>
        <option value="">Month</option>
        {[
          "Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ].map((month, idx) => (
          <option key={idx} value={idx + 1}>{month}</option>
        ))}
      </select>

      {/* Year }
      <select className="form-control animated-input" onChange={(e) => setJoining(prev => ({ ...prev, year: e.target.value }))}>
        <option value="">Year</option>
        {Array.from({ length: 50 }, (_, i) => new Date().getFullYear() - i).map(year => (
          <option key={year} value={year}>{year}</option>
        ))}
      </select>
    </div>
    {/* <small className="text-muted">Select Day, Month, Year</small> }
  </div>
 </div  >*/}

              <div className="row">
                <div className="col-md-4 mb-3">
                  <input type="text" className="form-control animated-input" placeholder="Department" onChange={(e) => setDepartment(e.target.value)} />
                </div>
                <div className="col-md-4 mb-3">
                  <input type="text" className="form-control animated-input" placeholder="Designation" onChange={(e) => setDesignation(e.target.value)} />
                </div>
                <div className="col-md-4 mb-3">
                  <input type="text" className="form-control animated-input" placeholder="Reporting Manager" onChange={(e) => setReportmanager(e.target.value)} />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <select className="form-control animated-input" onChange={(e) => setStatus(e.target.value)}>
                    <option value="">Select Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <input type="text" className="form-control animated-input" placeholder="Work Location" onChange={(e) => setWorkLocation(e.target.value)} />
                </div>
              </div>

              {/* Profile Upload */}
              <div className="row align-items-center">
                <div className="col-md-4 mb-3">
                  <input type="file" className="form-control animated-input" accept="image/*"  onChange={(event) => handleprofile(event)}/>
                </div>
                <div className="col-md-4 mb-3 text-center">
                  { <img src={profile} className="profile-preview" alt="Preview" />}
                </div>
              </div>

              <div className="text-center mt-4">
                <button type="submit" className="btn btn-gradient btn-lg">
                  Save Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  
  )
}
