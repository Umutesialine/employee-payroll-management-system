import { useEffect, useState } from "react";
import axios from "axios";

function Salary() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/salary")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-gray-700">Salary Records</h2>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full text-left">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="py-3 px-4">Employee Number</th>
              <th className="py-3 px-4">Gross Salary</th>
              <th className="py-3 px-4">Total Deduction</th>
              <th className="py-3 px-4">Net Salary</th>
              <th className="py-3 px-4">Month</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((s, i) => (
                <tr key={i} className="border-b hover:bg-gray-100 transition">
                  <td className="py-2 px-4">{s.employeeNumber}</td>
                  <td className="py-2 px-4">{s.grossSalary} RWF</td>
                  <td className="py-2 px-4">{s.totalDeduction} RWF</td>
                  <td className="py-2 px-4 text-green-600 font-semibold">
                    {s.netSalary} RWF
                  </td>
                  <td className="py-2 px-4">{s.month}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-500">
                  No salary records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Salary;