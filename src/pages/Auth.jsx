import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // ADMIN LOGIN
    if (
      isLogin &&
      email === "morimpalliganesh@gmail.com" &&
      password === "123456"
    ) {
      navigate("/admin");
      return;
    }

    // CREATE ACCOUNT
    if (!isLogin) {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      users.push({ email, password });

      localStorage.setItem("users", JSON.stringify(users));

      alert("Account Created Successfully");
      setIsLogin(true);
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Admin Login" : "Create Account"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          {isLogin ? "Admin Login" : "Create Account"}
        </button>
      </form>

      <p onClick={() => setIsLogin(!isLogin)} style={{ cursor: "pointer" }}>
        {isLogin ? "Create Account" : "Admin Login"}
      </p>
    </div>
  );
};

export default Auth;
