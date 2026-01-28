import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="navbar">
      <Link to="/">
      <button>Home</button>
      </Link>

       <Link to="/about">
      <button>About</button>
      </Link>

       <Link to="/contact">
      <button>Contact</button>
      </Link>

       <Link to="service">
      <button>Service</button>
      </Link>
    </div>
  )
}

export default Navbar