import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./login.css";

function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup() {
    try {
      const res = await axios.post("http://localhost:5000/signup", {
        username,
        email,
        password,
      });
      alert(res.data.message || res.data.messege || "User added");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || error.response?.data?.messege || "Signup failed");
    }
  }

  return (
    <div className="login-det">
      <div className="details">
        <h1>Sign up</h1>
        <input
          type="text"
          placeholder="Enter your Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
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
        <button type="button" onClick={handleSignup}>Sign up</button>
      </div>
    </div>
  );
}

export default Signup;
