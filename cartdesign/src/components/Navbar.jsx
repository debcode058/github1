import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return <>
  <header className="header">
        <nav className="navbar">
        <h1 className="logo">QuickKart</h1>
        <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/">About</Link></li>
        <li><Link to="/">service</Link></li>
        <li><Link to="/">pricing</Link></li>
        <li><Link to="/">contact</Link></li>
        </ul>   
        </nav>
    </header>
  
  </>
}

export default Navbar
