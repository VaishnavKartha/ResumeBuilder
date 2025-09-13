import { EyeIcon, EyeOff } from 'lucide-react';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/auth';
const SignUp = () => {
  
  const {signUp,error}=useAuth();
  const [userdetails,setUserdetails]=useState({
    username:"",
    email:"", 
    password:"",
  });
  
  
 const [showPassword,setShowPassword]=useState(false);
    const navigate=useNavigate();

  const signUpUser=()=>{
    const { username, email, password } = userdetails;
   if(!username || !email || !password)return toast.error("All fields are needed")

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return toast.error("Enter a valid email")

    if(password.length<6)return toast.error("Password must be of atleast 6 charaters long");

    signUp(userdetails);
   // navigate("/dashboard")


  }

  
  return (
    <div className='w-screen h-screen bg-light flex justify-center pt-10'>
      <div className='h-fit shadow-2xl bg-white flex flex-col w-[80%] md:w-[40%] p-5 rounded-lg gap-8'>
        <h1 className='text-center text-2xl font-semibold mb-4'>User SignUp</h1>

         <div className='flex flex-col gap-2'>
          <label className='font-medium'>Name</label>
          <input
            type='text'
            value={userdetails.username}
            onChange={(e)=>setUserdetails({...userdetails,username:e.target.value})}
            placeholder='eg. John Doe'
            className='border px-3 py-2 rounded-md'
          />
        </div>

        <div className='flex flex-col gap-2'>
          <label className='font-medium'>Email</label>
          <input
            type='text'
            value={userdetails.email}
            onChange={(e)=>setUserdetails({...userdetails,email:e.target.value})}
            placeholder='eg. abc@mail.com'
            className='border px-3 py-2 rounded-md'
          />
        </div>

         <div className='flex flex-col gap-2'>
          <label className='font-medium'>Password</label>
          <div className='relative flex'>
            <input
                type={showPassword?"text":"password"}
                value={userdetails.password}
                onChange={(e)=>setUserdetails({...userdetails,password:e.target.value})}
                placeholder='xyz'
                className='border px-3 py-2 rounded-md w-full'
            />
            <div onClick={()=>setShowPassword(!showPassword)} className='absolute right-0 self-center'>{showPassword?<EyeIcon/>:<EyeOff/>}</div>
          </div>
        </div>

        {error&&<div className='text-red-600'>{error}</div>}

        <div>
            <p>Already have an account? <span onClick={()=>navigate("/signin")} className='text-purple-500 cursor-pointer'>Login</span></p>
        </div>

        <button onClick={signUpUser} className='px-8 py-2 bg-purple-500 text-white cursor-pointer active:bg-primary-dull self-center'>SignIn</button>
      </div>
    </div>
  );
};

export default SignUp
