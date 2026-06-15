import React from 'react'

function Button({btn,handleClick,style}) {
  return (
    <button className={`cursor-pointer border m-1.5 p-1 ${style} rounded-[3px]`} onClick={handleClick}>{btn}</button>
  )
}

export default Button
