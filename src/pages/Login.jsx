import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ADMIN_EMAIL = "morimipalliganesh@gmail.com";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const { addUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // ADMIN LOGIN
      if (formData.email === ADMIN_EMAIL) {
        navigate("/admin");
      } else {
        alert("Only admin can login here");
      }
    } else {
      // USER SIGNUP
      addUser(formData);
      alert("Signup successful! Data saved.");
      setFormData({ name: "", email: "", phone: "", password: "" });
    }
  };

  return (
    <div className="auth-container">
      <div className="tabs">
        <button onClick={() => setIsLogin(true)}>Login</button>
        <button onClick={() => setIsLogin(false)}>Sign Up</button>
      </div>

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        {!isLogin && (
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            required
          />
        )}

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit">
          {isLogin ? "Admin Login" : "Create Account"}
        </button>
      </form>
    </div>
  );
};

export default Login;
