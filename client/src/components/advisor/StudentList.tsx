// import React, { useState } from 'react'
// import { advisorsData } from '../data/advisorsData';
// import { studentsData } from '../data/studentsData';

// const StudentList = () => {
//       const [advisor, setAdvisor] = useState(
//         advisorsData)
     
//       const [activeTab, setActiveTab] = useState("Dashboard");
//       const [generalUpdate, setGeneralUpdate] = useState("");
    
//       if (!advisor) {
//         return <div className="text-white text-center mt-20">Advisor not found</div>;
//       }
    
//       const addComment = (studentId, comment) => {
//         const updatedAdvisor = {
//           ...advisor,
//           students: advisor.students.map((s) =>
//             s.id === studentId ? { ...s, comments: [...s.comments, comment] } : s
//           ),
//         };
//         setAdvisor(updatedAdvisor);
//       };
    
    
    
//   return (
//     <div><div className="bg-linear-to-br from-gray-800 via-gray-900 to-black p-6 rounded-xl shadow-lg">
//             <h3 className="text-xl font-semibold mb-4 text-white">Assigned Students</h3>
//             {studentsData.map((s) => (
//               <div
//                 key={s.id}
//                 className="bg-gray-900 p-4 mb-4 rounded-lg shadow hover:shadow-lg transition-shadow"
//               >
//                 <div className="flex justify-between items-center mb-2">
//                   <h4 className="text-lg font-semibold text-white">{s.name}</h4>
//                   <span className="text-gray-400">{s.status}</span>
//                 </div>
//                 <p className="text-gray-300">Company: {s.company}</p>
//                 <p className="text-gray-300">Project: {s.project}</p>
//                 <p className="text-gray-300">Field: {s.field}</p>

//                 <div className="mt-3">
//                   <p className="text-gray-400 mb-1 font-semibold">Comments:</p>
//                   <ul className="text-gray-300 list-disc ml-5 mb-2">
//                     {s.comments.map((c, idx) => (
//                       <li key={idx}>{c}</li>
//                     ))}
//                   </ul>
//                   <div className="flex gap-2">
//                     <input
//                       type="text"
//                       placeholder="Add comment"
//                       className="flex-1 p-2 rounded-md bg-gray-800 text-white focus:outline-none"
//                       onKeyDown={(e) => {
//                         if (e.key === "Enter") {
//                           addComment(s.id, e.currentTarget.value);
//                           e.currentTarget.value = "";
//                         }
//                       }}
//                     />
//                     <span className="text-gray-500 text-sm">Press Enter to add</span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div></div>
//   )
// }

// export default StudentList


import React, { useState } from "react";
import { advisorsData } from "../data/advisorsData";
import { studentsData } from "../data/studentsData";

const StudentList = () => {
  const [advisor, setAdvisor] = useState(advisorsData);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [generalUpdate, setGeneralUpdate] = useState("");

  if (!advisor) {
    return <div className="text-white text-center mt-20">Advisor not found</div>;
  }

  const addComment = (studentId, comment) => {
    const updatedAdvisor = {
      ...advisor,
      students: advisor.students.map((s) =>
        s.id === studentId ? { ...s, comments: [...s.comments, comment] } : s
      ),
    };
    setAdvisor(updatedAdvisor);
  };

  return (
    <div className="p-6">
      <h3 className="text-xl font-semibold mb-4 text-white">Assigned Students</h3>

      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full bg-gray-900 text-white border border-gray-700">
          <thead className="bg-gray-800 text-gray-300">
            <tr>
              <th className="px-4 py-3 border-b border-gray-700 text-left">Name</th>
              <th className="px-4 py-3 border-b border-gray-700 text-left">Status</th>
              <th className="px-4 py-3 border-b border-gray-700 text-left">Company</th>
              <th className="px-4 py-3 border-b border-gray-700 text-left">Project</th>
              <th className="px-4 py-3 border-b border-gray-700 text-left">Field</th>
              <th className="px-4 py-3 border-b border-gray-700 text-left">Comments</th>
              <th className="px-4 py-3 border-b border-gray-700 text-left">Add Comment</th>
            </tr>
          </thead>

          <tbody>
            {studentsData.map((s) => (
              <tr key={s.id} className="hover:bg-gray-800 transition">
                <td className="px-4 py-3 border-b border-gray-700">{s.name}</td>
                <td className="px-4 py-3 border-b border-gray-700 text-gray-400">{s.status}</td>
                <td className="px-4 py-3 border-b border-gray-700">{s.company}</td>
                <td className="px-4 py-3 border-b border-gray-700">{s.project}</td>
                <td className="px-4 py-3 border-b border-gray-700">{s.field}</td>
                <td className="px-4 py-3 border-b border-gray-700">
                  <ul className="list-disc ml-4 text-gray-300">
                    {/* {s.comments.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))} */}
                  </ul>
                </td>

                <td className="px-4 py-3 border-b border-gray-700">
                  <input
                    type="text"
                    placeholder="Add comment"
                    className="w-full p-2 rounded bg-gray-800 text-white focus:outline-none"
                    // onKeyDown={(e) => {
                    //   if (e.key === "Enter") {
                    //     addComment(s.id, e.currentTarget.value);
                    //     e.currentTarget.value = "";
                    //   }
                    // }}
                  />
                  <p className="text-gray-500 text-xs mt-1">Press Enter</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;
