 'use client'
import NavLandPage from '@/src/components/NavLandPage';
import { useRouter } from 'next/router';
import React, { useState } from 'react'

const login = () => {
 const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'Student' });
  // const router = useRouter();

  const handleChange = (e:any) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e:any) => {
  
  }

  return (
   <div className="min-h-screen flex flex-col bg-[#121212] text-white">
  <NavLandPage />
  <main className="grow flex justify-center items-center px-4">
    <div className="bg-gradient-to-br from-[#1a1a1a] to-[#222222] p-10 rounded-2xl shadow-2xl w-full max-w-md">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
        <p className="text-gray-400 text-sm">
          Sign in to access your internship management dashboard
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 rounded-lg border border-gray-700 bg-[#121212] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 rounded-lg border border-gray-700 bg-[#121212] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
        />
        <button
          type="submit"
          className="w-full  hover:cursor-pointer py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition-all duration-300 font-semibold shadow-md hover:shadow-lg"
        >
          Login
        </button>
      </form>
      <p className="mt-6 text-center text-gray-400 text-sm">
        Don’t have an account?{' '}
        <a href="/auth/register" className="text-blue-500 hover:underline hover:cursor-pointer">
         Register
        </a>
      </p>
    </div>
  </main>
</div>

  )
}

export default login
