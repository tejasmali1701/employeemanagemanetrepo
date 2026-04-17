import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Addemployee from './Addemployee';
import ViewEmployee from './ViewEmployee';
import AdminDashboard from './AdminDashboard';
import AboutUs from './AboutUs';
import Home from './Home';
import Contact from './Contact';
import Services from './Services';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import NavBar from './NavBar';
import EmployeeDashboard from './EmployeeDashboard';
import EmpNav from './EmpNav';
import Registration from './Registration';
import ProtectedRoute from './ProtectedRoute';


function App() {
 
  return (
    <div className="App">
     {/* <Addemployee ></Addemployee> */}
     {/* <ViewEmployee></ViewEmployee> */}
  
     {/* <AboutUs></AboutUs> */}
     {/* <Home></Home> */}
     {/* <Contact></Contact> */}
     {/* <Services></Services> */}
    
     <BrowserRouter>
      {/* <Registration></Registration> */}
     {/* <EmpNav></EmpNav> */}

       {/* <AdminDashboard></AdminDashboard> */}
        {/* <EmployeeDashboard></EmployeeDashboard> */}
     <Routes>
       <Route path='/' element={<Registration></Registration>}></Route> 
      <Route path='/home' element={<Home></Home>}></Route>  
        {/* <Route
          path="/addemp"
          element={
            <ProtectedRoute roleRequired="admin">
              <Addemployee />
            </ProtectedRoute>
          }
        /> */}
      <Route path='/addemp' element={<Addemployee></Addemployee>}></Route>
      <Route path='/viewemp' element={<ViewEmployee></ViewEmployee>}></Route>
      <Route path='/services' element={<Services></Services>}></Route>
      <Route path='/about' element={<AboutUs></AboutUs>}></Route>
      <Route path='/contact' element={<Contact></Contact>}></Route>
      <Route path='/EmployeeDashboard' element={<EmployeeDashboard></EmployeeDashboard>}></Route>
      <Route path='/AdminDashboard' element={<AdminDashboard></AdminDashboard>}></Route>
     </Routes>
     </BrowserRouter>

   
    </div>
  );
}

export default App;

// function Appcontent() 
// {
//   let userinfo=localStorage.getItem("userinfo");
//   let isLoggedIn=JSON.parse(localStorage.getItem("isLoggedIn"));
//         let location=useLocation();
//   return (
//     <div>
//      {
    (isLoggedIn && location.pathname!="/")?
//      (userinfo && userinfo.role=="admin"?<NavBar></NavBar>:<EmpNav></EmpNav>)
//      }
//     </div>
//   )
// }