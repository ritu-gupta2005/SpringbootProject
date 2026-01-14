// import React from 'react'

// function AddUser() {
//   return (
//     <div className="container">
//   <div className="row">
//     {/* <div className="col-md-8 offset-md-3 border rounded p-4 mt-4 shadow"> */}
//     <div className="container border rounded p-4 mt-4 shadow" style={{ maxWidth: "900px" }}>

//       <h2 className='text-center m-4'>Register User</h2>
//     </div>
//   </div>
// </div>
//   )
// }

// export default AddUser


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

export default function AddUser() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
  });

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    // alert("User Registered Successfully ✅");
    await axios.post("http://localhost:8080/users", user);
     navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "80px",
        backgroundColor: "#f8f9fa",
      }}
    >
      <div
        className="border rounded shadow p-4 bg-white"
        style={{
          width: "600px",     // ✅ WIDTH FIX (MAIN)
          maxWidth: "95%",    // ✅ Mobile friendly
        }}
      >
        <h2 className="text-center mb-4">Register User</h2>

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Enter your name"
              onChange={onInputChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              name="username"
              placeholder="Enter your username"
              onChange={onInputChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">E-mail</label>
            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="Enter your e-mail address"
              onChange={onInputChange}
              required
            />
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-outline-primary me-2">
              Submit
            </button>
            <Link
              type="button"
              className="btn btn-danger" to="/"
              onClick={() => navigate("/")}
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

