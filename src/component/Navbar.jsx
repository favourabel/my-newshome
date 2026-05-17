import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>

      {/* Desktop Navbar */}
      <nav className='hidden md:flex mt-[60px] justify-between px-[10%] items-center'>

        <div className='text-black text-[60px] font-bold'>
          W.
        </div>

        <ul className='flex gap-[20px] text-[20px] text-gray-500'>
          <li><a href=''>Home</a></li>
          <li><a href=''>New</a></li>
          <li><a href=''>Popular</a></li>
          <li><a href=''>Trending</a></li>
          <li><a href=''>Categories</a></li>
        </ul>

      </nav>


      {/* Mobile Navbar */}
      <div className='md:hidden'>

        <div className='flex justify-between items-center px-[10%] mt-[20px]'>

          <p className='font-bold text-[35px]'>
            W.
          </p>

          {/* Hamburger Button */}
          <button onClick={() => setOpen(!open)} className='space-y-1'>

            <div className='w-[30px] h-[3px] bg-black'></div>
            <div className='w-[30px] h-[3px] bg-black'></div>
            <div className='w-[30px] h-[3px] bg-black'></div>

          </button>

        </div>


        {/* Mobile Menu */}
        {open && (
          <ul className='flex flex-col gap-[20px] text-[20px] text-gray-700 mt-[30px] px-[10%]'>

            <li><a href=''>Home</a></li>
            <li><a href=''>New</a></li>
            <li><a href=''>Popular</a></li>
            <li><a href=''>Trending</a></li>
            <li><a href=''>Categories</a></li>

          </ul>
        )}

      </div>

    </div>
  );
};

export default Navbar;