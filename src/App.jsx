
// import './App.css'
// import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
// import Navbar from './layout/Navbar';
// import Home from './pages/Home';
// import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
// import AddUser from './users/AddUser';

//  export default function App() {
 

//   return (   <div className='App'>
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route exact path="/" element={<Home/>}></Route>
//         <Route exact path="/adduser" element={<AddUser/>}/>
//       </Routes>
//     </Router>
//       </div>   
//   )
// }


import './App.css'
import "bootstrap/dist/css/bootstrap.min.css"

import Navbar from './layout/Navbar'
import Home from './pages/Home'
 import AddUser from './users/AddUser'
 import EditUser from './users/EditUser'
 import ViewUser from "./users/ViewUser";

import { BrowserRouter, Routes, Route } from 'react-router-dom'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
           <Route path="/adduser" element={<AddUser />} />
           <Route path="/edituser/:id" element={<EditUser />} />
           <Route path="/viewuser/:id" element={<ViewUser />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
