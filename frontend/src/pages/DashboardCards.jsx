import { useEffect, useState } from "react";
import axios from "axios";

function DashboardCards() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalSalaries: 0,
  });

  useEffect(() => {
    axios.get("http://localhost:5000/api/dashboard")
      .then(res => setStats(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Employees Card */}
      <div className="bg-blue-500 text-white p-6 rounded shadow">
        <h3 className="text-lg font-bold">Total Employees</h3>
        <p className="text-3xl mt-2">{stats.totalEmployees}</p>
      </div>

      {/* Departments Card */}
      <div className="bg-green-500 text-white p-6 rounded shadow">
        <h3 className="text-lg font-bold">Total Departments</h3>
        <p className="text-3xl mt-2">{stats.totalDepartments}</p>
      </div>

      {/* Salaries Card */}
      <div className="bg-yellow-500 text-white p-6 rounded shadow">
        <h3 className="text-lg font-bold">Total Salaries</h3>
        <p className="text-3xl mt-2">{stats.totalSalaries}</p>
      </div>
    </div>
  );
}

export default DashboardCards;