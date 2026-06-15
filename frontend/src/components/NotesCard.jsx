import React from 'react'
import Button from './Button'
function NotesCard({id,title,description,date,handleDelete,handleEdit}) {
  const standDate = new Date(date).toLocaleDateString()
  return (
    <div className='border flex flex-col h-full'>
      <div className='grow justify-between items-start p-2'>
        <div className='flex'>
          <div className='p-2'>{title}</div>
          <div className='p-2'>{standDate}</div>
        </div>
        <div className='break-words min-w-0 whitespace-pre-wrap line-clamp-6 hover:line-clamp-none transition-all'>{description}</div>

      </div>
      <div className='mt-1.5 mx-3 flex justify-end'>
        <Button btn="Edit" style ="bg-blue-500 text-white" handleClick={handleEdit}/>
        <Button btn="Delete" style ="bg-red-500 text-white" handleClick ={handleDelete}/>
      </div>
    </div>
  )
}

export default NotesCard
