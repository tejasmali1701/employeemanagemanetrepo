
import axios from 'axios';
import React, { useEffect, useState } from 'react'



export default function ViewEmployee() 
{
  let [employee, setEmployee] = useState([]);
  let [reload, setreload] = useState(false);
  let [showform, setshowform] = useState(false);

  // Employee details for update
  // let [empid, setempid] = useState("");
  let [fname, setFname] = useState("");
  let [mname, setMname] = useState("");
  let [lname, setLname] = useState("");
  let [gender, setgender] = useState("");
  let [email, setemail] = useState("");
  let [dob, setdob] = useState("");
  let [contact, setcontact] = useState("");
  let [adhar, setadhar] = useState("");
  let [pan, setpan] = useState("");
  let [address, setAddress] = useState("");
  let [profile, setProfile] = useState("");
  let [exp, setExp] = useState("");
  let [salary, setsalary] = useState(0);
  let [joining, setjoining] = useState("");
  let [department, setdepartment] = useState("");
  let [designation, setdesignation] = useState("");
  let [reportmanager, setreportmanager] = useState("");
  let [status, setstatus] = useState("");
  let [worklocation, setworklocation] = useState("");
 let [empid, setempid] = useState("");
  // Search
  let [searchby, setsearchby] = useState("");
  let [keyword, setkeyword] = useState("");
  let [searchresult, setsearchresult] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/findall")
      .then((res) => setEmployee(res.data))
      .catch(() => alert("Error fetching data"));
  }, [reload]);

  const deleteemp = (id) => {
    axios
      .delete(`http://localhost:8080/deletebyid?empid=${id}`)
      .then((res) => {
        alert(res.data);
        setreload(!reload);
      });
  };

  const handleprofile = (e) => {
    const file = e.target.files[0];
    const filepath = URL.createObjectURL(file); // live preview
    setProfile(filepath);
  };

  const readytopupdate = (emp) => {
    setshowform(true);
    setempid(emp.empid);
    setFname(emp.fname);
    setMname(emp.mname);
    setLname(emp.lname);
    setdob(emp.dob);
    setAddress(emp.address);
    setgender(emp.gender);
    setemail(emp.email);
    setcontact(emp.contact);
    setadhar(emp.adhar);
    setpan(emp.pan);
    setExp(emp.exp);
    setsalary(emp.salary);
    setjoining(emp.joining);
    setreportmanager(emp.reportmanager);
    setstatus(emp.status);
    setworklocation(emp.worklocation);
    setdepartment(emp.department);
    setdesignation(emp.designation);
    setProfile(emp.profile);
  };

  const update = (e) => {
    e.preventDefault();
    let updatedrecord = {
      empid,
      fname,
      mname,
      lname,
      gender,
      email,
      dob,
      contact,
      adhar,
      pan,
      address,
      profile,
      exp,
      salary,
      joining,
      department,
      designation,
      reportmanager,
      status,
      worklocation,
    };
    axios
      .put(`http://localhost:8080/updateemp?id=${empid}`, updatedrecord)
      .then(() => {
        alert("Employee Updated Successfully");
        setshowform(false);
        setreload(!reload);
      });
  };

  // const searchemployee = () => {
  //   let url = "";
  //   if (searchby === "fname") url = `http://localhost:8080/findbyfname?fname=${keyword}`;
  //   else if (searchby === "lname") url = `http://localhost:8080/findbylname?lname=${keyword}`;
  //   else if (searchby === "department") url = `http://localhost:8080/findbydept?dept=${keyword}`;
  //   else url = `http://localhost:8080/findbydesig?desig=${keyword}`;

  //   axios.get(url).then((res) => {
  //     if (res.data.length === 0) {
  //       alert(`No record found for ${searchby}`);
  //       setsearchresult([]);
  //     } else setsearchresult(res.data);
  //   });
  // };

  return (
    <div className="container my-4">
      {/* Search Section */}
      {/* <div className="d-flex flex-wrap gap-2 mb-4 align-items-center">
        <label>Search By:</label>
        <select onChange={(e) => setsearchby(e.target.value)} className="form-select w-auto">
          <option value="">Select</option>
          <option value="fname">First Name</option>
          <option value="lname">Last Name</option>
          <option value="designation">Designation</option>
          <option value="department">Department</option>
        </select>
        {searchby && (
          <>
            <input
              type="text"
              className="form-control w-auto"
              placeholder={`Enter ${searchby}`}
              onChange={(e) => setkeyword(e.target.value)}
            />
            <button className="btn btn-gradient" onClick={searchemployee}>
              Search
            </button>
          </>
        )}
      </div> */}

      {/* Employee Cards */}
      <div className="row">
        {(searchresult.length > 0 ? searchresult : employee).map((emp) => (
          <div key={emp.empid} className="col-sm-6 col-md-4 col-lg-3 mb-4">
            <div className="card employee-card shadow-lg hover-card">
              <img src={emp.profile} height={"200"} className="card-img-top profile-img" alt="profile" />
              <div className="card-body">
                <h5 className="card-title">{emp.fname} {emp.lname}</h5>
                <p>Email: {emp.email}</p>
                <p>Contact: {emp.contact}</p>
                <p>Dept: {emp.department}</p>
                <p>Designation: {emp.designation}</p>
                 <span className={`badge ${emp.status === "Active" ? "bg-success" : "bg-danger"}`}>
                      {emp.status}
                </span>

                <div className="d-flex gap-2 mt-3">
                  <button className="btn btn-warning btn-sm" onClick={() => readytopupdate(emp)}>Update</button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteemp(emp.empid)}>Delete</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Update Modal */}
      {showform && (
  <div className="modal fade show d-block animated-modal">
    <div className="modal-dialog modal-xl">
      <div className="modal-content shadow-lg">
        <div className="modal-header">
          <h5 className="modal-title">Update Employee</h5>
          <button className="btn-close" onClick={() => setshowform(false)}></button>
        </div>
        <div className="modal-body">
          <form onSubmit={update} className="animated-form">
            {/* Personal Details */}
            <h5>Personal Details</h5>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label>First Name</label>
                <input type="text" className="form-control" value={fname} onChange={(e) => setFname(e.target.value)} />
              </div>
              <div className="col-md-4 mb-3">
                <label>Middle Name</label>
                <input type="text" className="form-control" value={mname} onChange={(e) => setMname(e.target.value)} />
              </div>
              <div className="col-md-4 mb-3">
                <label>Last Name</label>
                <input type="text" className="form-control" value={lname} onChange={(e) => setLname(e.target.value)} />
              </div>
            </div>

            <div className="row">
              <div className="col-md-4 mb-3">
                <label>Gender</label>
                <select className="form-control" value={gender} onChange={(e) => setgender(e.target.value)}>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label>Email</label>
                <input type="email" className="form-control" value={email} onChange={(e) => setemail(e.target.value)} />
              </div>
              <div className="col-md-4 mb-3">
                <label>DOB</label>
                <input type="date" className="form-control" value={dob} onChange={(e) => setdob(e.target.value)} />
              </div>
            </div>

            <div className="row">
              <div className="col-md-4 mb-3">
                <label>Contact</label>
                <input type="text" className="form-control" value={contact} onChange={(e) => setcontact(e.target.value)} />
              </div>
              <div className="col-md-4 mb-3">
                <label>Aadhar</label>
                <input type="text" className="form-control" value={adhar} onChange={(e) => setadhar(e.target.value)} />
              </div>
              <div className="col-md-4 mb-3">
                <label>PAN</label>
                <input type="text" className="form-control" value={pan} onChange={(e) => setpan(e.target.value)} />
              </div>
            </div>

            <div className="mb-3">
              <label>Address</label>
              <textarea className="form-control" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>

            {/* Professional Details */}
            <h5>Professional Details</h5>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label>Experience (Years)</label>
                <input type="number" className="form-control" value={exp} onChange={(e) => setExp(e.target.value)} />
              </div>
              <div className="col-md-4 mb-3">
                <label>Salary</label>
                <input type="number" className="form-control" value={salary} onChange={(e) => setsalary(e.target.value)} />
              </div>
              <div className="col-md-4 mb-3">
                <label>Joining Date</label>
                <input type="date" className="form-control" value={joining} onChange={(e) => setjoining(e.target.value)} />
              </div>
            </div>

            <div className="row">
              <div className="col-md-4 mb-3">
                <label>Department</label>
                <input type="text" className="form-control" value={department} onChange={(e) => setdepartment(e.target.value)} />
              </div>
              <div className="col-md-4 mb-3">
                <label>Designation</label>
                <input type="text" className="form-control" value={designation} onChange={(e) => setdesignation(e.target.value)} />
              </div>
              <div className="col-md-4 mb-3">
                <label>Reporting Manager</label>
                <input type="text" className="form-control" value={reportmanager} onChange={(e) => setreportmanager(e.target.value)} />
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label>Status</label>
                <select className="form-control" value={status} onChange={(e) => setstatus(e.target.value)}>
                  <option value="">Select Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label>Work Location</label>
                <input type="text" className="form-control" value={worklocation} onChange={(e) => setworklocation(e.target.value)} />
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-6">
                <label>Profile Image</label>
                <input type="file" className="form-control" accept="image/*" onChange={handleprofile} />
              </div>
              <div className="col-md-6">
                {profile && <img src={profile} height="150" alt="preview" className="img-fluid rounded animated-img" />}
              </div>
            </div>

            <div className="text-center">
              <button type="submit" className="btn btn-gradient px-4">Update Employee</button>
            </div>

          </form>
        </div>
      </div>
    </div>
  </div>
)}

    </div>
  );
}