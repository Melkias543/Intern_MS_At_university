import React from 'react'
import Link from 'next/link';

const NavLandPage = () => {
  return (


    <nav className="bg-[#1a1a1a] p-4 text-white flex justify-between shadow-md">
      <h1 className="font-bold text-xl">University Internship System</h1>
      <div className="space-x-4">
        <Link href="/auth/login" className="hover:text-gray-400 hover:cursor-pointer">Login</Link>
        <Link href="/auth/register" className="hover:text-gray-400 hover:cursor-pointer">Register</Link>
      </div>
    </nav>


  )
}

export default NavLandPage