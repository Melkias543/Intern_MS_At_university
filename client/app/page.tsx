import NavLandPage from "@/src/components/NavLandPage";
import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
     <div className="min-h-screen flex flex-col bg-[#121212] text-white">
      <NavLandPage />
      <main className="grow flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold mb-6">Welcome to the University Internship System</h1>
        <p className="mb-6 text-center text-gray-300 max-w-xl">
          Manage internships, applications, and track your progress easily.
        </p>
        <div className="flex space-x-4">
          <Link href="/auth/login">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded hover:cursor-pointer">
              Login
            </button>
          </Link>
          <Link href="/auth/register">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded hover:cursor-pointer">
              Register
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}
