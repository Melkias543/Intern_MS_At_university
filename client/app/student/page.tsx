"use client";
import React, { useState } from "react";
import { studentsData } from "../../src/components/data/studentsData";
import StudentSidebar from "../../src/components/StudentSidebar";
import Stud_Reg from "@/src/components/Stud_Reg";
import ReportProgress from "@/src/components/ReportProgress";
import SpecialReport from "@/src/components/SpecialReport";


export default function StudentDashboardPage({ studentId = 1 }) {
  const [student, setStudent] = useState(
    studentsData.find((s) => s.id === studentId)
  );

  const [activeTab, setActiveTab] = useState("Dashboard");

  if (!student) {
    return (
      <div className="text-white text-center mt-20">
        Student not found.
      </div>
    );
  }
 

  return (
    <div className="flex min-h-screen bg-[#0d0d0d]">
      {/* Sidebar */}
      <StudentSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h2 className="text-3xl font-bold text-white mb-6">
          Welcome, {student.name}
        </h2>

        <div className="bg-linear-to-br from-gray-800 via-gray-900 to-black p-6 rounded-xl shadow-lg">
          {activeTab === "Dashboard" && (
          <table className="w-full text-left text-gray-100 border border-gray-600 rounded-lg overflow-hidden shadow-lg">
  <tbody>
    <tr className="bg-gray-800 hover:bg-gray-700 transition-colors duration-200">
      <td className="p-4 font-semibold border-b border-gray-600 w-1/3">Advisor</td>
      <td className="p-4 border-b border-gray-600">{student.advisor || 'N/A'}</td>
    </tr>
    <tr className="bg-gray-900 hover:bg-gray-800 transition-colors duration-200">
      <td className="p-4 font-semibold border-b border-gray-600">Company</td>
      <td className="p-4 border-b border-gray-600">{student.company || 'N/A'}</td>
    </tr>
    <tr className="bg-gray-800 hover:bg-gray-700 transition-colors duration-200">
      <td className="p-4 font-semibold border-b border-gray-600">Project</td>
      <td className="p-4 border-b border-gray-600">{student.project || 'N/A'}</td>
    </tr>
    <tr className="bg-gray-900 hover:bg-gray-800 transition-colors duration-200">
      <td className="p-4 font-semibold border-b border-gray-600">Field</td>
      <td className="p-4 border-b border-gray-600">{student.field || 'N/A'}</td>
    </tr>
    <tr className="bg-gray-800 hover:bg-gray-700 transition-colors duration-200">
      <td className="p-4 font-semibold">Status</td>
      <td className="p-4">{student.status || 'N/A'}</td>
    </tr>
  </tbody>
</table>

          )}

          {activeTab === "Reports" && (
            <SpecialReport/>
          )}

          {activeTab === "Update Status" && (
            <ReportProgress/>
          )}
        </div>

        
{activeTab === "Register Internship" && (
  <Stud_Reg/>
)}

      </main>
    </div>
  );
}
