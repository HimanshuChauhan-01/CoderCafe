import React from 'react'
import { FiMenu } from 'react-icons/fi';
import {motion} from 'framer-motion'
const Navbar = ({sideBar,setSideBar}) => {
  return (
    <nav className='absolute top-0 left-0 w-full pt-10 text-white z-20 '>
      <div className='container'>
        <div className='flex justify-between items-center'>
          {/* logo section  */}
          <motion.h1 
          initial={{ opacity: 0, y: -100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.2,
                }}
                 className='text-2xl font-semibold'><span className='text-primary'>CODERS</span> CAFE</motion.h1>
          {/* Hamburger Menu Section  */}
          <motion.div
          initial={{ opacity: 0, y: -100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.2,
                }}>
            <div className='hamburger-menu cursor-pointer' onClick={()=>setSideBar(!sideBar)}>
              <FiMenu size={24} />
            </div>
          </motion.div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
