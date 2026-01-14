

import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom';



export default function Home() {
    const [users, setUsers] = useState([]);

    const {id}= useParams();

    useEffect(() => {
        loadUsers();
        
    }, []);
    const loadUsers = async () => {
        const result = await axios.get("http://localhost:8080/users");
        setUsers(result.data);
    };

    const deleteUser = async (id) => {
        await axios.delete(`http://localhost:8080/users/${id}`);
        loadUsers();
    };

  return (
    <div className='container'>
        <div className='py-4'>

            <table className="table border">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Name</th>
      <th scope="col">Username</th>
      <th scope="col">Email</th>
      <th scope='col'>Action</th>
    </tr>
  </thead>
  <tbody>
  {
   users.map((user, index) => (
    <tr key={user.id}>
      <th scope="row" key={index}>{index + 1}</th>
      <td>{user.name}</td>
      <td>{user.username}</td>
      <td>{user.email}</td>

  <td>
    {/* <button className="btn btn-primary mx-2">View</button> */}   
   <Link
  className="btn btn-primary mx-2"
  to={`/viewuser/${user.id}`}
>
  View
</Link>

    <Link className="btn btn-outline-primary mx-2" to={`/edituser/${user.id}`}>Edit</Link>
    <button className="btn btn-danger mx-2"
    onClick={() => deleteUser(user.id)}
    >Delete</button>
  </td>
    </tr>
   ))
  }
  </tbody>
</table>

        </div>
    </div>
  )
}


// export default function Home() {

//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     loadUsers();
//   }, []);

//   const loadUsers = async () => {
//     const res = await axios.get("http://localhost:8080/users");
//     setUsers(res.data);
//   };

//   return (
//     <div className="container-fluid mt-2">
//       <table className="table table-striped table-hover">
//         <thead className="table-dark">
//           <tr>
//             <th scope='col'>#</th>
//             <th scope='col'>Email</th>
//             <th scope='col'>Username</th>
//             <th scope='col'>Name</th>
//             <th scope='col'>Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {users.map((user, index) => (
//             <tr key={user.id}>
//               <td>{index + 1}</td>
//               <td>{user.email}</td>
//               <td>{user.username}</td>
//               <td>{user.name}</td>
//               <td>
//                 <button className="btn btn-primary mx-2">View</button>
//                 <button className="btn btn-outline-primary mx-2">Edit</button>
//                 <button className="btn btn-danger mx-2">Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

