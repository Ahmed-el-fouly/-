import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'


export default function Layout() {
    return <>


        <Navbar />
        <div className=" p-5 my-5 w-100">
            <Outlet />
        </div>
        <Footer />



    </>
}
