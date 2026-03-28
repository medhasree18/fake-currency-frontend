import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import InputField from "../components/InputField";
import Button from "../components/Button";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const registerUser = async () => {
    try {
      await API.post("/auth/register", user);
      alert("Registered Successfully!");
    } catch {
      alert("Error registering");
    }
  };

  return (
    <div>
      <Navbar />
      <h2>Register</h2>
      <InputField name="name" placeholder="Name" onChange={handleChange} />
      <InputField name="email" placeholder="Email" onChange={handleChange} />
      <InputField type="password" name="password" placeholder="Password" onChange={handleChange} />
      <Button text="Register" onClick={registerUser} />
    </div>
  );
}

export default Register;