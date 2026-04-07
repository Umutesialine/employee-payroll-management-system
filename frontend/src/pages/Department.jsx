import { useEffect, useState } from "react";
import axios from "axios";

function Department() {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/departments")
      .then((res) => setDepartments(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-gray-700">Departments</h2>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full text-left">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="py-3 px-4">Department Code</th>
              <th className="py-3 px-4">Department Name</th>
              <th className="py-3 px-4">Gross Salary</th>
            </tr>
          </thead>

          <tbody>
            {departments.length > 0 ? (
              departments.map((d, i) => (
                <tr
                  key={i}
                  className="border-b hover:bg-gray-100 transition"
                >
                  <td className="py-2 px-4">{d.departmentCode}</td>
                  <td className="py-2 px-4">{d.departmentName}</td>
                  <td className="py-2 px-4">{d.grossSalary} RWF</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="3"
                  className="text-center py-4 text-gray-500"
                >
                  No department records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Department;