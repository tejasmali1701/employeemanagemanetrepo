import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Registration.css"

export default function Registration() {
  let [Login, setLogin] = useState(true);
  let[fristname,setfristname]=useState("")
  let[lastname,setlastname]=useState("")
  let[email,setemail]=useState("")
  let[gender,setgender]=useState("")
  let[contactno,setcontactno]=useState("")
  let[username ,setusername]=useState("")
  let[password,setpassword]=useState("")
  let[confirmpass,setconfirmpassword]=useState("")
  let[empid,setempid]=useState(1)
  let[role,setrole]=useState("employee")
  let navigate=useNavigate();


 
  let register=(event)=>
  {
    event.preventDefault()
    axios.get(`http://localhost:8080/findbyid?id=${empid}`)
    .then((response)=>
    {
      if(!response.data || response.data.length == 0)
      {
        alert("Employee id does not exists..Registration Fail...")
      }
      else{
        let user={fristname,lastname,gender,email,contactno,username,password,confirmpass,empid,role};
        console.log(user);
        axios.post("http://localhost:8080/register",user)
        
        .then((response)=>
        {
          if(response.data=="user already registered...")
            
          {
            alert(response.data)
            setLogin(true)
          }
          else if(response.data=="registraction completed") {
            alert(response.data)
            setLogin(true)
          }
          
          else{
            alert("Username alerady exists")
          }
        })
        .catch((error)=>
        {
          alert("error in registration");
        })
      }

    })
  }


 let login=(event)=>{
  event.preventDefault();
  let user={username,password};
  axios.post("http://localhost:8080/login",user)
  .then((response)=>{
    if(response.data)
    {
      alert("Login successfull");
      let user=response.data;
      localStorage.setItem("userinfo",JSON.stringify(user));
      localStorage.setItem("isLoggedIn",true);
      if(user.role=="admin")
      {
        navigate("/AdminDashboard")
      }
      else{
        navigate("/home")
      }
    }
  })
  .catch((error)=>{
    console.log(error);
    alert("Invalid Input...Login Failed...")
  })

 }





  return (
    <div className="container mt-5">
      <div className="card p-4 shadow" style={{ maxWidth: "700px", margin: "auto" }}>


        {/* REGISTRATION FORM */}
        {!Login && (
          <form  onSubmit={register}>
            <h4 className="text-center mb-4">Registration</h4>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label>First Name</label>
                <input type="text" className="form-control" onChange={(event)=>{setfristname(event.target.value)}}/>
              </div>

              <div className="col-md-6 mb-3">
                <label>Last Name</label>
                <input type="text" className="form-control" onChange={(event)=>{setlastname(event.target.value)}}/>
              </div>
            </div>

            <div className="mb-3">
              <label>Email</label>
              <input type="email" className="form-control" onChange={(event)=>{setemail(event.target.value)}}/>
            </div>

            <div className="mb-3">
              <label>Gender</label>
              <select className="form-control" onChange={(event)=>{setgender(event.target.value)}}>
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

            <div className="mb-3">
              <label>Contact No</label>
              <input type="number" className="form-control" onChange={(event)=>{setcontactno(event.target.value)}}/>
            </div>

            <div className="mb-3">
              <label>User Name</label>
              <input type="text" className="form-control" onChange={(event)=>{setusername(event.target.value)}} />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input type="password" className="form-control" onChange={(event)=>{setpassword(event.target.value)}}/>
            </div>

            <div className="mb-3">
              <label>Confirm Password</label>
              <input type="password" className="form-control" onChange={(event)=>{setconfirmpassword(event.target.value)}}/>
            </div>

            <div className="mb-3">
              <label>Employee ID</label>
              <input type="number" className="form-control" onChange={(event)=>{setempid(event.target.value)}}/>
            </div>

            <div className="mb-3">
              <label>Employee Role</label>
              <select  onChange={(event)=>{setrole(event.target.value)}}>
              <option>Select Role</option>
              <option selected value="employee">Employee</option>
             </select>
            </div>
            <div>
            <button type="submit" className="btn btn-success mx-3 w-20">
                Register
            </button>
            <button className="btn btn-success  w-20" onClick={()=>{setLogin(true)}}>
                Already have an account? Login
            </button>
            </div>
          </form>
        )}

        {/* LOGIN FORM */}
        {Login && (
          <form onSubmit={login}>
            <h4 className="text-center mb-4">Login</h4>
            
            <div className="mb-3">
              <label>User Name</label>
              <input type="text" className="form-control" onChange={(event)=>{setusername(event.target.value)}} />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input type="password" className="form-control" onChange={(event)=>{setpassword(event.target.value)}} />
            </div>
            <div>
            <button className="btn btn-primary">Login</button>
            <button className="btn btn-primary mx-3" onClick={()=>{setLogin(false)}}>Click here?to Registration</button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}