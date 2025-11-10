import React from 'react'
import { useState } from 'react';
import { close, logo, menu } from "../assets";
import { navLinks } from "../constant";

const Navbar = () => {
  const [open, setopen] = useState(false)
  return (
    <nav className='w-full flex py-6 justify-between items-center navbar'>
      <img src={logo} alt="hoobank" className='w-[124px] h-[32px]' />
      <ul className='list-none sm:flex hidden justify-end items-center flex-1'>
        {navLinks.map((nav, index) => (
          <li
            key={nav.id}
            className={`font-poppins font-normal cursor-pointer text-[16px]
            text-white ${index === navLinks.length - 1 ? 'mr-0' : 'mr-10'}`}
          >
            <a href={`#${nav.id}`}>
              {nav.title}
            </a>

          </li>
        ))
        }
      </ul>
      <div className='sm:hidden flex flex-1 justify-end items-center'>
        <img src={open ? close : menu} alt="" className='w-[28px] h-[28px] object-contain' onClick={() => setopen(!open) } />


        <div className={`${open ? 'flex':'hidden'} p-6 bg-black  opacity-90  my-2 absolute top-20 right-0 mx-4 min-w-[140px] rounded-xl sidebar transition`}>

        </div>
      </div>

    </nav>
  )
}

export default Navbar
