import React from 'react'
import { Link, NavLink } from 'react-router-dom'


export default function Navbar() {
    return <>

        <nav>
            <div className="bg-dark fixed-top d-flex justify-content-between align-items-center">

                <div>
                    <Link className='text-decoration-none me-5 ms-3 rounded-5 p-3 bg-warning text-white' to="Blog">ابدأ القراءة</Link>
                    <i class="fa-solid fa-magnifying-glass"></i>
                </div>

                <ul className="list-unstyled d-flex gap-4 mb-0 justify-content-center  ">
                    <NavLink to="About" className={({ isActive }) => `text-decoration-none text-white rounded-5 p-2 ${isActive ? "active" : "text-white"}`}>من نحن</NavLink>
                    <NavLink to="Blog" className={({ isActive }) => `text-decoration-none text-white rounded-5 p-2 ${isActive ? "active" : "text-white"}`}>المدونة</NavLink>
                    <NavLink to="/" className={({ isActive }) => `text-decoration-none text-white rounded-5 p-2 ${isActive ? "active" : "text-white"}`}>الرئيسية</NavLink>
                </ul>
                <Link to="/"  className='text-decoration-none'>
                    <h1 className=' text-white'>عدسة</h1>
                    <p className='text-warning m-2'>عالم التصوير الفوتوغرافي</p>
                </Link >

            </div>

        </nav>


    </>
}
