import { ArrowLeft, HomeIcon } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Tooltip from './Tooltip'
import UserDetails from './UserDetails'
import Education from './Education'
import Skills from './Skills'
import Experience from './Experience'
import ProjectDetails from './ProjectDetails'

const Details = ({resumeData,setResumeData,saveChanges}) => {
    const [activeFormIndex,setActiveFormIndex]=useState(1);
    const [width,setWidth]=useState(0);
    const handleClick=()=>{
        setWidth(prev=>prev+(100/4));
        setActiveFormIndex(prev=>prev+1)
    }

    const handleBack=()=>{
        setWidth(prev=>prev-(100/4));
        setActiveFormIndex(prev=>prev-1)
    }
   // console.log(width);

   
  return (
    <section className=''>
        <div className='flex justify-between items-center border-b border-gray-500/40 pb-1'>
        <Link to="/dashboard    ">
            <div className='relative main-tool'>
                <HomeIcon/>
                <Tooltip name={"Home"}/>
            </div>
        </Link>
            <div className='flex items-center gap-2'>
                {activeFormIndex>1&&<button onClick={handleBack} className='bg-purple-500 cursor-pointer px-2 py-1 rounded-[4px]'><ArrowLeft stroke='white'/></button>}
                {activeFormIndex<=4?<button onClick={handleClick} className='bg-purple-500 cursor-pointer px-2 py-1 text-white rounded-[4px]'>Next</button>:
                <button onClick={saveChanges} className='bg-purple-500 cursor-pointer px-2 py-1 text-white rounded-[4px]'>Submit</button>}
                
            </div>
        </div>
        <div className='bg-violet-500 h-2 rounded-full transition-all duration-300 ease-in-out' style={{width:`${width}%`}}></div>
        <div className='mt-8 border border-gray-300/40 p-4'>
            {activeFormIndex==1&&<UserDetails resumeData={resumeData} setResumeData={setResumeData}/>}
            {activeFormIndex==2&&<Education resumeData={resumeData} setResumeData={setResumeData}/>}
            {activeFormIndex==3&&<Skills resumeData={resumeData} setResumeData={setResumeData}/>}
            {activeFormIndex==4&&<Experience resumeData={resumeData} setResumeData={setResumeData}/>}
            {activeFormIndex==5&&<ProjectDetails resumeData={resumeData} setResumeData={setResumeData}/>}
        </div>
    </section>
  )
}

export default Details
