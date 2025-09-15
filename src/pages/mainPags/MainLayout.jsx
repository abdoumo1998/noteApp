import React from 'react'
import { Outlet } from 'react-router'
import MyNavbar from '../../components/Navbar'

export default function MainLayout() {
  return (
    <>
    <MyNavbar/>
    <Outlet/>
    </>
  )
}
