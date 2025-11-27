
'use client'

import NavLandPage from '@/src/components/NavLandPage'
// import { useRouter } from 'next/router';
import React, { useState } from 'react'

const register = () => {
    const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'Student' });
  // const router = useRouter();

  const handleChange = (e:any) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e :any)=> {
  
  }
  return (
    <div>


    <div className="min-h-screen flex flex-col bg-[#121212] text-white">
      <NavLandPage />
      <main className="grow flex justify-center items-center">
        <form onSubmit={handleSubmit} className="bg-[#1a1a1a] p-8 rounded shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
          <input
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full mb-4 p-2 rounded border border-gray-600 bg-[#121212] text-white"
          />
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full mb-4 p-2 rounded border border-gray-600 bg-[#121212] text-white"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full mb-4 p-2 rounded border border-gray-600 bg-[#121212] text-white"
          />
          <select
            name="role"
            onChange={handleChange}
            className="w-full mb-4 p-2 rounded border border-gray-600 bg-[#121212] text-white"
          >
            <option value=""  >Register As </option>
            <option>Student</option>
            <option>Advisor</option>
            <option>Admin</option>
          </select>
          <button type="submit" className=" hover:cursor-pointer w-full bg-blue-600 hover:bg-blue-700 py-2 rounded text-white">
            Register
          </button>
        </form>
      </main>
    </div>

</div>
  )
}

export default register