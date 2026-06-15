import React from 'react'
import { useState } from 'react';
function Navbar({searchQuery, setSearchQuery}) {

  
  return (
    <div className='flex justify-around gap-2 p-1 fixed w-full bg-pink-300 items-center'>
        <h2>Notes</h2>
        <div className='relative'>
          <input placeholder='Search Note' className='p-2 rounded-2xl pl-3' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}/>
          {searchQuery && (<button className='absolute right-3 top-2' onClick={() =>setSearchQuery("")}>&times;</button>)}
        </div>
        <div>Vivek</div>
    </div>
  )
}

export default Navbar
