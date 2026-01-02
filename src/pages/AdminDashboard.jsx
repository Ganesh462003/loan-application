import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const { users, adminLogout } = useContext(AuthContext);
  const navigate = useNavigate();

  const logout = () => {
    adminLogout();
    navigate("/login");
  };

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>
      <button onClick={logout}>Logout</button>

      <h3>Loan Applicants</h3>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
