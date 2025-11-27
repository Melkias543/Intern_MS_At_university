"use client";
import React, { useState } from "react";
import { advisorsData } from "../../src/components/data/advisorsData";
import AdvisorSidebar from "../../src/components/AdvisorSidebar";
import GeneralInfo from "@/src/components/advisor/GeneralInfo";
import StudentList from "@/src/components/advisor/StudentList";

export default function AdvisorDashboard({ advisorId = 1 }) {
  const [advisor, setAdvisor] = useState(
    advisorsData.find((a) => a.id === advisorId)
  );
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [generalUpdate, setGeneralUpdate] = useState("");

  if (!advisor) {
    return <div className="text-white text-center mt-20">Advisor not found</div>;
  }

  const addComment = (studentId:any, comment:string) => {
    const updatedAdvisor = {
      ...advisor,
      students: advisor.students.map((s) =>
        s.id === studentId ? { ...s, comments: [...s.comments, comment] } : s
      ),
    };
    setAdvisor(updatedAdvisor);
  };

  const addGeneralUpdate = () => {
    if (!generalUpdate.trim()) return;
    setAdvisor({
      ...advisor,
      generalUpdates: [...advisor.generalUpdates, generalUpdate],
    });
    setGeneralUpdate("");
  };

  return (
    <div className="flex min-h-screen bg-[#0d0d0d]">
      <AdvisorSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 p-6 flex flex-col gap-6">
        <h2 className="text-3xl font-bold text-white mb-4">
          Welcome, {advisor.name}
        </h2>

        {activeTab === "Dashboard" && (
          <div className="bg-linear-to-br from-gray-800 via-gray-900 to-black p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-white">Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gray-900 p-4 rounded-lg shadow">
                <h4 className="text-gray-300 font-semibold">Total Students</h4>
                <p className="text-white text-2xl font-bold">
                  {advisor.students.length}
                </p>
              </div>
              <div className="bg-gray-900 p-4 rounded-lg shadow">
                <h4 className="text-gray-300 font-semibold">Pending Projects</h4>
                <p className="text-white text-2xl font-bold">
                  {advisor.students.filter((s) => s.status === "Pending").length}
                </p>
              </div>
              <div className="bg-gray-900 p-4 rounded-lg shadow">
                <h4 className="text-gray-300 font-semibold">Ongoing Projects</h4>
                <p className="text-white text-2xl font-bold">
                  {advisor.students.filter((s) => s.status === "Ongoing").length}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Students" && (
          <StudentList/>
        )}

        {activeTab === "General Updates" && (
         <GeneralInfo/>
        )}
      </main>
    </div>
  );
}
