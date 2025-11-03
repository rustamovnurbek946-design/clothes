import { Navbar } from '@material-tailwind/react'
import React from 'react'
import { Outlet } from 'react-router-dom'
import { NavbarSimple } from '../components/Navbar'

const Layout = () => {
  return (
    <div>
        <NavbarSimple/>
        <Outlet/>
    </div>
  )
}

export default Layout