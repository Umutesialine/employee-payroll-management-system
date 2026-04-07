import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-60 bg-gray-800 text-white p-4">
      <h2 className="text-xl mb-6">EPMS</h2>

      <ul className="space-y-3">
        <li><Link to="/dashboard/employee">Employee</Link></li>
        <li><Link to="/dashboard/department">Department</Link></li>
        <li><Link to="/dashboard/salary">Salary</Link></li>
        <li><Link to="/dashboard/reports">Reports</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;