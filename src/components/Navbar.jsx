import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='h-[60px] bg-blue-600 flex justify-between items-center px-3'>
        <div className='brand font-bold'>UserApp</div>
        <div className='flex gap-4'>
            <Link to={"/"}>Home</Link>
            <Link to={"about"}>About</Link>
             <Link to={"users"}>User</Link>
        </div>
    </div>
  )
}

export default Navbar;