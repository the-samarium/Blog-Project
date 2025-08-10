import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row p-2 justify-between items-center shadow-md shadow-gray'>
        <Link to={'/'}><h1 className='ml-3 text-2xl font-bold'>Blogs</h1></Link>
        <ul className='flex flex-row mr-3 gap-5 font-semibold text-md'>
            <Link to={"/login"}><li>Login</li></Link>
            <Link to={"/signup"}><li>SignUp</li></Link>
        </ul>
    </div>
  )
}

export default Navbar