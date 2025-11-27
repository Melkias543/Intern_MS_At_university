
'use client'
import React, { useState } from "react";

import Header from '../../src/components/Header'
import SideBar from '../../src/components/Sidebar'
import DashboardCard from '../../src/components/DashboardCard'
import StudentsList from "../../src/components/StudentsList";
import AdvisorsList from "../../src/components//AdvisorsList";
import ReportsList from "../../src/components/ReportsList";

export default function AdminDashboard() {
  const [activeView, setActiveView] = useState("dashboard");

  const [active, setActive] = useState("Dashboard")

  return (
    <div className="flex min-h-screen bg-[#0d0d0d] text-gray-200">
      <SideBar setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col">
        <Header />

        <main className="p-6">
          {activeView === "dashboard" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
              <DashboardCard
                title="Total Students"
                count="245"
                description="View all registered students"
                button="View Students"
                onClick={() => setActiveView("students")}
              />
              <DashboardCard
                title="Advisors"
                count="32"
                description="Assign and manage advisors"
                button="Manage Advisors"
                onClick={() => setActiveView("advisors")}
              />
              <DashboardCard
                title="Reports"
                count="78"
                description="View internship progress reports"
                button="View Reports"
                onClick={() => setActiveView("reports")}
              />
            </div>
          )}

          {activeView === "students" && <StudentsList />}
          {activeView === "advisors" && <AdvisorsList />}
          {activeView === "reports" && <ReportsList />}
        </main>
      </div>
    </div>
  );
}
