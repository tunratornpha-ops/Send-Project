import React from 'react'


export const Section2 = () => {
    return (
        <div className='h-190 w-full bg-black flex justify-center items-center'>
            <div className='h-160 w-140 rounded bg-white flex flex-col items-center justify-center gap-10'>
                <h1 className='text-4xl font-mono font-semibold text-black mt-10'>Join US</h1>

                <input type="text" placeholder='Username' className='border-solid border-b w-100' />
                <input type="text" placeholder='Email' className='border-solid border-b w-100' />
                <input type="text" placeholder='Tel.No' className='border-solid border-b w-100' />

                <div>
                    <input type="checkbox" name="" id="" className='w-5 h-5 mr-2' />
                    <span>Yes,join us to your newsletter</span>
                </div>
                <button className="bg-orange-400 font-semibold border rounded-full w-60 h-14 mb-10 hover:cursor-pointer hover:bg-orange-300 transition-all active:scale-95 text-white text-xl">submit</button>
            </div>


        </div>

    )
}

export default Section2
