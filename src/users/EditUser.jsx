import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function EditUser() {

  const navigate = useNavigate();
  const { id } = useParams();   // ✅ ID yahin milegi

  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
  });

  // 🔹 page load pe user data laao
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const result = await axios.get(`http://localhost:8080/users/${id}`);
    setUser(result.data);
  };

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    await axios.put(`http://localhost:8080/users/${id}`, user); // ✅ CORRECT
    navigate("/");
  };

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{ width: "500px" }}>
        <h3 className="text-center mb-3">Edit User</h3>

        <form onSubmit={onSubmit}>
          <input
            type="text"
            className="form-control mb-3"
            name="name"
            value={user.name}
            onChange={onInputChange}
            required
          />

          <input
            type="text"
            className="form-control mb-3"
            name="username"
            value={user.username}
            onChange={onInputChange}
            required
          />

          <input
            type="email"
            className="form-control mb-3"
            name="email"
            value={user.email}
            onChange={onInputChange}
            required
          />

          <button className="btn btn-primary me-2" type="submit">
            submit
          </button>

          <Link className="btn btn-danger" to="/">
            Cancel
          </Link>
        </form>
      </div>
    </div>
  );
}


