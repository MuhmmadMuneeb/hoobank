import React from 'react'

const Button = ({styles}) => {
  return (
  <button type='button' className={`cursor-pointer py-4 px-6 bg-blue-gradient  font-poppins font-medium text-[18px] text-[#00040f] outline-none ${styles}`}>
    Get Started
  </button>
  )
}

export default Button
