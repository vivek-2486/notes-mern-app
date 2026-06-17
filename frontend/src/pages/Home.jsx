import React from 'react'
import { useNavigate } from 'react-router'

function Home() {
    const navigate = useNavigate()

    const handleClick = () =>{
        navigate('/Signup');
    }
  return (
<div className="min-h-[85vh] flex flex-col items-center justify-center bg-gradient-to-b from-yellow-50 to-yellow-100 px-4 text-center">

    <span className="text-5xl mb-3">📝</span>

    <h1 className="text-5xl font-bold text-yellow-900">
        Welcome to Notes
    </h1>

    <p className="mt-4 max-w-md text-yellow-800">
        Simple note taking for your daily ideas, tasks, and reminders.
    </p>

    <button
        onClick={handleClick}
        className="mt-8 bg-yellow-500 text-white px-8 py-3 rounded-lg hover:bg-yellow-600 transition"
    >
        Get Started
    </button>

</div>
  )
}

export default Home
