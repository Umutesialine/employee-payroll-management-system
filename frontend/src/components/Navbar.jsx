import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // optional: clear session/local storage
    localStorage.removeItem("user");

    // redirect to login
    navigate("/");
  };

  return (
    <div className="w-full bg-white shadow px-6 py-4 flex justify-between items-center">
      
      {/* Left Side */}
      <div>
        <h1 className="text-xl font-semibold text-gray-700">
          Employee Payroll Management System
        </h1>
        <p className="text-sm text-gray-500">
          Welcome, Admin 👋
        </p>
      </div>

      {/* Right Side */}
      <div>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

    </div>
  );
}

export default Navbar;