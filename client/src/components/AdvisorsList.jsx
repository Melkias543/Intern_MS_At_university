// src/components/StudentsList.jsx
import React from "react";

const students = [
  { id: 1, name: "Abel Tadesse", department: "Computer Science", status: "Assigned" },
  { id: 2, name: "Selam Asfaw", department: "Information Systems", status: "Pending" },
  { id: 3, name: "Hana Bekele", department: "Software Engineering", status: "Completed" },
];

export default function StudentsList() {
  return (
    <div className="bg-linear-to-br from-gray-800 via-gray-900 to-black p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-6 text-white">
        Registered Students
      </h2>
      <table className="w-full text-left border-collapse text-gray-300">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="p-3">#</th>
            <th className="p-3">Name</th>
            <th className="p-3">Department</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr
              key={s.id}
              className="hover:bg-linear-to-r hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 transition-colors duration-300 rounded-md"
            >
              <td className="p-3">{s.id}</td>
              <td className="p-3">{s.name}</td>
              <td className="p-3">{s.department}</td>
              <td className="p-3 font-semibold">{s.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
