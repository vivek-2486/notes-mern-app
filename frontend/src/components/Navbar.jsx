import React from 'react'
import { useState } from 'react';
import {Link} from 'react-router'
import { useNavigate } from 'react-router';
function Navbar({searchQuery, setSearchQuery}) {
  const navigate = useNavigate()
  const username = localStorage.getItem('username');
  const email = localStorage.getItem('email');
  const handleLogOut = () =>{
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    
    
    navigate('/login'); 
  }
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center gap-4 p-3 bg-yellow-400 border-b border-yellow-200 shadow-sm">

    <h2 className="text-xl font-bold text-yellow-700 tracking-wide">
        Notes
    </h2>

    <div className="relative flex-1 max-w-xs mx-2">
        <input
            placeholder="Search Note..."
            className="w-full p-2 pl-4 pr-8 rounded-full border border-yellow-300 bg-yellow-50 text-gray-800 placeholder-yellow-600 text-sm outline-none focus:ring-2 focus:ring-yellow-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
        />

        {searchQuery && (
            <button
                className="absolute inset-y-0 right-3 flex items-center text-lg text-yellow-600 hover:text-yellow-800"
                onClick={() => setSearchQuery("")}
            >
                &times;
            </button>
        )}
    </div>

    <div className="flex items-center gap-4 text-sm">
        <div className="hidden sm:block text-yellow-700">
            Welcome:{" "}
            <span className="font-bold text-yellow-900">
                {username}
            </span>
        </div>

        <button
            onClick={() => handleLogOut()}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold transition"
        >
            Logout
        </button>
    </div>

</div>
  )
}

export default Navbar
