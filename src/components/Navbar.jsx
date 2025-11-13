import React, { useState } from 'react'
import { IoIosMenu } from "react-icons/io";
import { IoMdClose } from "react-icons/io";
import Responsive from './Responsive';
const Navbar = () => {
  const [open,setOpen]=useState(false);
  return (
    <div className='max-w-7xl mx-auto py-4 flex justify-between items-center px-2 md:px-4 bg-[#0f131f89] z-21'>
      {/* logoSection */}
      <div className="logo">
        <h2 className='font-light text-2xl cursor-pointer'>HR<span className='text-[#9d9aad] font-bold'>Tech</span></h2>
      </div>
      {/* Menu Section */}
      <nav className='hidden md:block'>
        <ul className='flex gap-8 cursor-pointer items-center text-lg'>
          <li>About</li>
          <li>Testimonials</li>
          <li>Contact Us</li>
          <li>Service</li>
          <button className='btn bg-blue-900 px-4 py-1 rounded-md cursor-pointer shadow-black shadow-2xl'>login</button>
        </ul>
          </nav>
          {open?<IoMdClose className='text-4xl md:hidden cursor-pointer' onClick={()=>setOpen(false)} />:<IoIosMenu  onClick={()=>setOpen(true)} className='cursor-pointer text-4xl md:hidden'/>}
          <Responsive open={open} setOpen={setOpen}/>
    </div>
  )
}

export default Navbar;