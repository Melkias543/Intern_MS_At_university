import React from "react";

function Stud_Reg() {
  return (
    <div className="w-[70%] justify-center items-center m-auto">
      <div className="text-gray-300 flex flex-col gap-4 w-full justify-center items-center m-auto">
        <h3 className="text-xl font-semibold mb-4 text-white">
          Register Your New Internship
        </h3>
        <form
          className="flex flex-col gap-4 w-full"
        >
          <input
            name="company"
            placeholder="Company Name"
            required
            className="p-2 rounded-md bg-gray-800 text-white focus:outline-none w-full"
          />
          <input
            name="project"
            placeholder="Project Name"
            required
            className="p-2 rounded-md bg-gray-800 text-white focus:outline-none w-full"
          />
          <input
            name="field"
            placeholder="Project Field"
            required
            className="p-2 rounded-md bg-gray-800 text-white focus:outline-none w-full"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-md font-semibold hover:opacity-90 transition-all duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Stud_Reg;
