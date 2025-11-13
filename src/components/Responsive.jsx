import React from 'react'

const Responsive = ({open}) => {  
  return (
    <div className={`${open?"left-0":"-left-[100%]"} px-8 mt-17 md:hidden w-[75%] bg-[#7b819229] fixed bottom-0 top-0 z-20 flex h-screen`}>
      
    <div className='flex items-center justify-start'></div>
      <nav className='mt-12'>
         <ul className='flex flex-col gap-12 cursor-pointer items-center text-lg'>
          <li>About</li>
          <li>Testimonials</li>
          <li>Contact Us</li>
          <li>Service</li>
          <button className='btn bg-blue-900 px-4 py-1 rounded-md cursor-pointer shadow-black shadow-2xl'>login</button>
        </ul>
      </nav>
    </div>
  )
}

export default Responsive