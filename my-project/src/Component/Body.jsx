import React from 'react'
import artistImage from '../assets/Gemini_Generated_Image_adel1radel1radel.png'

export const Body = () => {
    return (
        <div
            className='h-screen w-screen bg-cover bg-center bg-no-repeat flex flex-col justify-center items-center relative '
            style={{ backgroundImage: `url(${artistImage})` }}>
            {/* เพิ่ม Overlay สีดำจางๆ เพื่อให้ข้อความอ่านง่ายขึ้น (ถ้าต้องการ) */}
            <div className='absolute inset-0 bg-black/60'></div>

            <div className='relative z-10 playfair-display-400 text-white text-8xl text-center mb-12'>
                Master the Artist
            </div>

            <div className='relative z-10 mt-10'>
                <button className='bg-orange-400 p-2 px-10 rounded text-lg font-semibold text-white hover:bg-orange-300 transition-all active:scale-95 shadow-lg'>
                    OUR PRODUCTS
                </button>
            </div>
        </div>
    )
}

export default Body;