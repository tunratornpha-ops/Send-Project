import React from 'react'
import { Link } from 'react-router-dom';

export const Navbar = () => {
    return (
        <div className='flex justify-between bg-black h-12 w-full items-center text-white overflow-visible'>
            <div className=' m-14 text-3xl playfair-display-400'>
                <Link to="/">Logo</Link>
            </div>
            <div className='flex gap-15 items-center mr-10'>

                {/* ABOUT DROPDOWN */}
                <div className="dropdown">
                    {/* ปุ่มหลัก */}
                    <a href="#" className='hover:underline'>About</a>

                    {/* เมนูที่ซ่อนอยู่ */}
                    <div className="dropdown-menu">
                        <a href="/ourstory">Our Story</a>
                        <a href="#">Team</a>
                    </div>
                </div>

                {/* SERVICE DROPDOWN */}
                <div className="dropdown">
                    <a href="#" className='hover:underline'>Service</a>

                    <div className="dropdown-menu">
                        <a href="#">Design</a>
                        <a href="#">Consult</a>
                    </div>
                </div>

                <a href='#' className='hover:underline'>Contact</a>

                {/* ปุ่ม JOIN */}
                <button href="" className='bg-white text-black w-16 h-8 rounded-lg flex justify-center items-center hover:cursor-pointer hover:bg-gray-200'>
                    Join
                </button>

            </div>

        </div>

    )
}

export default Navbar