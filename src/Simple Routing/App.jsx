import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import "./style.css";


const App = () => {
  return (
    <div>
        <Navbar></Navbar>
        <Outlet></Outlet>
    </div>
  )
}

export default App