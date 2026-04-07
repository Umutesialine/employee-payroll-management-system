import { useEffect, useState } from "react";
import axios from "axios";

function Reports() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/report")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      <h2 className="text-2xl font-bold mb-6 text-gray-700">
        Payroll Report
      </h2>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        
        <table className="min-w-full text-left">
          
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Position</th>
              <th className="py-3 px-4">Department</th>
              <th className="py-3 px-4">Net Salary</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((r, i) => (
                <tr
                  key={i}
                  className="border-b hover:bg-gray-100 transition"
                >
                  <td className="py-2 px-4">
                    {r.firstName} {r.lastName}
                  </td>
                  <td className="py-2 px-4">{r.position}</td>
                  <td className="py-2 px-4">{r.departmentName}</td>
                  <td className="py-2 px-4 text-green-600 font-semibold">
                    {r.netSalary} RWF
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-4 text-gray-500"
                >
                  No data available
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default Reports;