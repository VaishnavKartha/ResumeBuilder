import React from 'react'
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../Context/userContext';

const Landing = () => {
    const navigate=useNavigate();
    const {authUser}=useContext(AuthContext)
    console.log(authUser)
  return (
    <div className='w-screen h-screen flex justify-center pt-20 max-md:px-4'>
        <div className='flex flex-col items-center'>
            <h1 className='font-bold text-4xl md:text-6xl'>Build Your Resume With <span className='text-purple-500'>AI</span></h1>
            <p className='text-gray-500 text-lg md:text-2xl pt-4'>Effortlessly Carft a StandOut Resume With AI</p>

            <div className='w-full flex justify-center gap-4 mt-20 '>
                <button onClick={()=>navigate("/signin")} className='bg-purple-500 text-white text-sm md:text-xl px-4 py-2 rounded-xl cursor-pointer'>Get Started</button>
                <button className='px-4 py-2 border border-gray-300 text-sm md:text-xl rounded-xl cursor-pointer'>Watch Video</button>
            </div>
        </div>
        
    </div>
  )
}

export default Landing
