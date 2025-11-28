

import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center mx-5 my-3 p-5 border-1 border-yellow-400 rounded-md ' >

        <div className='flex items-center '>
            <h1 className='text-yellow-400 text-2xl font-bold'>Beiger </h1>
            <h1 className='text-white text-2xl font-light  font-stretch-extra-expanded'>Agencies</h1>
        </div>

        <ul className='flex gap-4'>
            <li className='text-white hover:text-yellow-400'>Home</li>
            <li className='text-white hover:text-yellow-400'>Services</li>
            <li className='text-white hover:text-yellow-400'>About</li>
        </ul>

    </nav>
  )
}

export default Navbar