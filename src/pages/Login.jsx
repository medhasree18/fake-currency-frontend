import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import InputField from "../components/InputField";
import Button from "../components/Button";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const loginUser = async () => {
    try {
      await API.post("/auth/login", user);
      alert("Login Successful!");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div>
      <Navbar />
      <h2>Login</h2>
      <InputField name="email" placeholder="Email" onChange={handleChange} />
      <InputField type="password" name="password" placeholder="Password" onChange={handleChange} />
      <Button text="Login" onClick={loginUser} />
    </div>
  );
}

export default Login;