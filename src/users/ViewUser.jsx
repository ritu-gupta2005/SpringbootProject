import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ViewUser() {
  const [user, setUser] = useState({});
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      loadUser();
    }
  }, [id]);

  const loadUser = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/users/${id}`);
      console.log(res.data);
      setUser(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
   <div className="container">
  <div className="row justify-content-center">
    <div className="col-12 col-md-10 col-lg-8 border rounded p-4 mt-4 shadow">

      <h2 className="text-center mb-4">User Details</h2>

      <div className="card p-4 shadow">
        <div className="card-header">
          Details of user id : <b>{id}</b>
        </div>

        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <b>Name :</b> {user.name}
          </li>
          <li className="list-group-item">
            <b>UserName :</b> {user.username}
          </li>
          <li className="list-group-item">
            <b>Email :</b> {user.email}
          </li>
        </ul>
      </div>

      <Link className="btn btn-primary my-3" to="/">
        Back to Home
      </Link>

    </div>
  </div>
</div>
  )
};