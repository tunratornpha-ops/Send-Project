import React from 'react'

export const Section = () => {
    return (
        <div className='h-screen w-full bg-mixed-vibrant'>
            <div className="flex justify-between">
                <div className='px-10 mt-14  font-mono text-5xl'>Masterpiece</div>
                <a href="#" className='mt-30 mr-22 text-xl font-mono underline hover:cursor-pointer'>Artist Products  →  </a>

            </div>



            <div className='flex overflow-x-auto '>
                <div className=" mt-10 ml-10 shadow-lg ">
                    <div className='bg-neutral-300 h-100 w-80 rounded-md flex items-center justify-center'>
                        <img src="" alt="" />
                        <ul>
                            <li>
                                Name
                            </li>
                            <li>
                                details
                            </li>
                        </ul>
                    </div>
                </div>

                <div className=" mt-10 ml-10   shadow-lg " >
                    <div className='bg-neutral-300 h-100 w-80 rounded-md flex items-center justify-center'>
                        <img src="" alt="" />
                        <ul>
                            <li>
                                Name
                            </li>
                            <li>
                                details
                            </li>
                        </ul>
                    </div>
                </div>

                <div className=" mt-10 ml-10  shadow-lg  ">
                    <div className='bg-neutral-300 h-100 w-80 rounded-md flex items-center justify-center '>
                        <img src="" alt="" className='' />
                        <ul>
                            <li>
                                Name
                            </li>
                            <li>
                                details
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 ml-10 shadow-lg ">
                    <div className='bg-neutral-300 h-100 w-80 rounded-md flex items-center justify-center'>
                        <img src="" alt="" />
                        <ul>
                            <li>
                                Name
                            </li>
                            <li>
                                details
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-10 ml-10 shadow-lg ">
                    <div className='bg-neutral-300 h-100 w-80 rounded-md flex items-center justify-center'>
                        <img src="" alt="" />
                        <ul>
                            <li>
                                Name
                            </li>
                            <li>
                                details
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Section