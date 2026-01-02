import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Admin = () => {
  const { users } = useContext(AuthContext);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Admin Dashboard</h2>

      {users.length === 0 ? (
        <p>No users registered</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Password</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.password}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Admin;
