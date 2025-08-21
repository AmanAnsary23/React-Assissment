import React from 'react'
import {Link} from 'react-router-dom'

const Home = () => {
  return (
    <>
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-sm p-6">
        <div className="text-center mt-60">
          <h1 className="text-xl font-semibold text-gray-900">Welcome to PopX</h1>
          <p className="text-gray-500 mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>

          <div className="mt-6 space-y-3">
            <Link to="/login">
            <button className="w-full py-3 rounded-md bg-purple-600 text-white font-medium hover:bg-purple-700 transition">
              Create Account
            </button>
            </Link>

            <Link to="/signup">
            <button className="w-full py-3 rounded-md bg-purple-200 text-purple-800 font-medium hover:bg-purple-300 transition">
              Already Registered? Login
            </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Home