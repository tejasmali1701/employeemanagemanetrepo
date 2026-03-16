import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Addemployee from './Addemployee';
import ViewEmployee from './ViewEmployee';


function App() {
  return (
    <div className="App">
     {/* <Addemployee ></Addemployee> */}
     <ViewEmployee></ViewEmployee>
    </div>
  );
}

export default App;
