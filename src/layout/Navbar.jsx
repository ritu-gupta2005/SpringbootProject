// import React from 'react'

// export default function 
// () {
//   return (
//     <div>
        
//       <nav className="navbar navbar-expand-lg bg-body-tertiary">
//      <div className="container-fluid">
//     <a className="navbar-brand"
//      href="#">Navbar</a>
//     <button className="navbar-toggler"
//      type="button" data-bs-toggle="collapse" 
//      data-bs-target="#navbarSupportedContent"
//       aria-controls="navbarSupportedContent" 
//       aria-expanded="false"
//        aria-label="Toggle navigation">
//       <span className="navbar-toggler-icon"></span>
//     </button>
//   </div>
// </nav>
//     </div>
//   )
// }


import React from "react";
 import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          Full stack application
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
  
        <Link className="btn btn-outline-light ms-auto" to="/adduser">
          Add User
        </Link>  

      </div>
    </nav>
  );
}
