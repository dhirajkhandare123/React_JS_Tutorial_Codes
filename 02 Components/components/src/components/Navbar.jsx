import React from 'react'
import './navbar.css'
const Navbar = () => {
  return (
    <div className='navbar'>
        <div className="left-nav">Dhiraj</div>
        <div className="right-nav">
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li>Contact</li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar