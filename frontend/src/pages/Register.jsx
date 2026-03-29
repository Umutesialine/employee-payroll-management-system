import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        username,
        email,
        password,
      });

      alert("Registered successfully ✅");
      navigate("/");

    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input placeholder="Username"
          onChange={(e) => setUsername(e.target.value)} /><br/><br/>

        <input placeholder="Email"
          onChange={(e) => setEmail(e.target.value)} /><br/><br/>

        <input type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} /><br/><br/>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;