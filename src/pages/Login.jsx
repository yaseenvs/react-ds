import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });
      alert(res.data.message || res.data.messege || "Login Successful");
      navigate("/home");
    } catch (error) {
      alert(error.response?.data?.message || error.response?.data?.messege || "Login failed");
    }
  }

  return (
    <div className="login-det">
      <div className="details">
        <h1>Sign in</h1>
        <input
          type="email"
          placeholder="Enter your Email Id"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="button" onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
