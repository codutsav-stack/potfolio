import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className='navbar'>
        <div className='nav-logo'>
            Kismat.
        </div>
        <ul className='nav-links'>
            <li>Home</li>
            <li><a href="#about">About</a></li>
            <li>Work</li>
            <li>Contact</li>
        </ul>
    </nav>
  )
}

export default Navbar
