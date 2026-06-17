import React from 'react'
import Button from './Button'
function NotesCard({id,title,description,date,handleDelete,handleEdit}) {
  const standDate = new Date(date).toLocaleDateString()
  return (
   <div className='border border-yellow-200 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full'>
  
  <div className='grow p-4'>
    
    <div className='flex justify-between items-center mb-3'>
      <h3 className='font-bold text-lg text-yellow-900 break-words'>
        {title}
      </h3>

      <span className='text-xs text-gray-500 whitespace-nowrap ml-2'>
        {standDate}
      </span>
    </div>

    <div className='text-gray-700 break-words min-w-0 whitespace-pre-wrap line-clamp-6 hover:line-clamp-none transition-all'>
      {description}
    </div>

  </div>

  <div className='border-t border-yellow-100 p-3 flex justify-end gap-2'>
    <Button
      btn="Edit"
      style="bg-blue-500 hover:bg-blue-600 text-white"
      handleClick={handleEdit}
    />

    <Button
      btn="Delete"
      style="bg-red-500 hover:bg-red-600 text-white"
      handleClick={handleDelete}
    />
  </div>

</div>
  )
}

export default NotesCard
