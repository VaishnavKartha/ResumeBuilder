import React, { useContext, useState } from 'react'
import { AuthContext } from '../Context/userContext'
import { useAuth } from '../hooks/auth';
import { Link } from 'react-router-dom';
import { ChevronDown,ChevronUp } from 'lucide-react';

const Navbar = () => {
  const {authUser}=useContext(AuthContext);
  const [isShow,setIsShow]=useState(false);
  const {logout}=useAuth();
  const Logout=()=>{
    logout();
  }
  return (
   <nav id='no-print' className='px-4 w-screen py-2 border-b border-gray-200 flex justify-between'>
    <img src='' alt='logo'/>

    <div className='flex gap-2'>
      <Link to="/dashboard">
        <button className='border border-gray-300/50 px-2 cursor-pointer bg-gray-100'>Dashboard</button>
      </Link>

      {authUser&&<div className='flex relative' onClick={()=>{setIsShow(!isShow)}}>
        {authUser&&<span className='border rounded-full w-[30px] flex justify-center items-center h-[30px] bg-[#8A2BE2] text-white'>{authUser.username.charAt(0).toUpperCase()}</span>}
        {!isShow?<ChevronDown width={"20px"} className='cursor-pointer'/>:<ChevronUp width={"20px"} className='cursor-pointer'/>}

        <div className={`absolute border border-gray-300/60 top-full -left-10 px-4 py-2 ${isShow?"opacity-100":"opacity-0"} transition-all duration-200 ease-in-out`}>
          {authUser&&<button onClick={Logout} className='border border-gray-300/50 text-white px-2 cursor-pointer bg-purple-500'>Logout</button>}
        </div>
      </div>}



        
        
    </div>

   </nav>
  )
}

export default Navbar
