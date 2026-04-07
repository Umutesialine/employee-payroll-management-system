import { useEffect, useState } from "react";
import axios from "axios";

function Employee() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/employees")
      .then((res) => {
        console.log(res.data); // debug
        setEmployees(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Employee List</h2>

      {employees.length === 0 ? (
        <p className="text-gray-600">No employees found</p>
      ) : (
        <div className="overflow-x-auto shadow-md rounded-lg bg-white">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-blue-500 text-white text-left">
                <th className="p-3 border">ID</th>
                <th className="p-3 border">First Name</th>
                <th className="p-3 border">Last Name</th>
                <th className="p-3 border">Position</th>
                <th className="p-3 border">Telephone</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp, index) => (
                <tr
                  key={index}
                  className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="p-3 border">{emp.employyeNumber}</td>
                  <td className="p-3 border">{emp.firstName}</td>
                  <td className="p-3 border">{emp.lastName}</td>
                  <td className="p-3 border">{emp.position}</td>
                  <td className="p-3 border">{emp.telephone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Employee;