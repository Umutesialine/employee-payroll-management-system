import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Routes, Route } from "react-router-dom";

import Employee from "./Employee";
import Department from "./Department";
import Salary from "./Salary";
import Reports from "./Reports";
import DashboardCards from "./DashboardCards"; // import cards

function Dashboard() {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-6 overflow-auto flex-1">
          <Routes>
            <Route path="/" element={<DashboardCards />} /> {/* Default dashboard */}
            <Route path="employee" element={<Employee />} />
            <Route path="department" element={<Department />} />
            <Route path="salary" element={<Salary />} />
            <Route path="reports" element={<Reports />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;