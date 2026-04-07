import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const login = async () => {
    if (!form.userName || !form.password) {
      alert("Please enter username and password");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/login", form);

      if (res.data.success) {
        // Save user info
        localStorage.setItem("user", JSON.stringify(res.data.user));

        // Redirect to dashboard
        navigate("/dashboard");
      } else {
        alert(res.data.message || "Invalid credentials");
      }
    } catch (error) {
      console.log(error.response ? error.response.data : error.message);
      alert(error.response ? error.response.data.message : "Server error, try again later");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl mb-4">Login</h2>

        <input
          name="userName"
          placeholder="Username"
          onChange={handleChange}
          className="border p-2 w-full mb-2"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="border p-2 w-full mb-2"
        />

        <button onClick={login} className="bg-blue-500 text-white w-full p-2">
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;