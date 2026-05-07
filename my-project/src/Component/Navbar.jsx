import React from 'react'

export const Navbar = () => {
    return (
        <div className='flex justify-between bg-black h-12 w-screen items-center text-white'>
            <div className=' m-14 text-3xl playfair-display-400'>
                Logo
            </div>
            <div className=' flex gap-10 m-14'>
                <a href='#' className='hover:underline'>About</a>
                <a href='#' className='hover:underline'>Contact</a>
                <a href='#' className='hover:underline'>Service</a>
                <div>
                    <button className='bg-white text-black w-16 h-8 rounded-lg flex justify-center items-center hover:bg-gray-200'>Join</button>
                </div>
            </div>

        </div>

    )
}

export default Navbar