// src/components/ReportsList.jsx
import React from "react";

const reports = [
  { id: 1, student: "Abel Tadesse", company: "EthioTech", grade: "A" },
  { id: 2, student: "Selam Asfaw", company: "Kuraz Tech", grade: "B+" },
  { id: 3, student: "Hana Bekele", company: "Haramaya Labs", grade: "A-" },
];

export default function ReportsList() {
  return (
    <div className="bg-linear-to-br from-gray-800 via-gray-900 to-black p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-6 text-white">
        Internship Reports
      </h2>
      <table className="w-full text-left border-collapse text-gray-300">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="p-3">#</th>
            <th className="p-3">Student</th>
            <th className="p-3">Company</th>
            <th className="p-3">Grade</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((r) => (
            <tr
              key={r.id}
              className="hover:bg-linear-to-r hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 transition-colors duration-300 rounded-md"
            >
              <td className="p-3">{r.id}</td>
              <td className="p-3">{r.student}</td>
              <td className="p-3">{r.company}</td>
              <td className="p-3 font-semibold">{r.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
