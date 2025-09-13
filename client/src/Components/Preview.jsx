import React, { useContext, useState } from 'react'
import PersonalPreview from './Preview/PersonalPreview'
import ExperiencePrev from './Preview/ExperiencePrev'
import EducationPrev from './Preview/EducationPrev'
import Projects from './Preview/Projects'
import Skills from './Preview/Skills'
import ColorPicker from './ColorPicker'
import { Theme } from '../Context/ThemeContext'
import { useNavigate, useParams } from 'react-router-dom'

const Preview = ({resumeData,setResumeData}) => {
  const [showColors,setShowColors]=useState(false)
  const {currentTheme}=useContext(Theme)
  console.log(currentTheme)
  const {resumeid}=useParams();
  const navigate=useNavigate();
  const handleClick=()=>{
    window.print();
  }
  return (
    <div className='shadow-md min-h-screen flex flex-col '>

      <div id='no-print' className='flex justify-between'>
        <div className='relative'>
          <button onClick={()=>setShowColors(!showColors)} className='text-white px-2 py-1 bg-purple-500 rounded-sm cursor-pointer'>Change Theme</button>
          {showColors&&<ColorPicker showColors={showColors} setShowColors={setShowColors}/>}
        </div>

        <div>
          <button onClick={()=>navigate(`/dashboard/resume/${resumeid}/view`)} className='text-white px-2 py-1 bg-purple-500 rounded-sm cursor-pointer'>Preview and Download</button>
        </div>

      </div>

      <div style={{"--font-color":currentTheme?.text||"blue"}} className='flex text-[var(--font-color)] '>
          
        <div className={`p-4 w-[300px] border-r bg-[color:var(--theme-bg)]/30 `} style={{"--theme-bg":currentTheme?.background||"purple"}}>
          <PersonalPreview resumeData={resumeData}/>
          <EducationPrev resumeData={resumeData}/>

        </div>

        <div className='p-4 w-full '>
          {resumeData?.workExperience[0]?.company&&<ExperiencePrev resumeData={resumeData}/>}
          {resumeData?.projects[0]?.title&&<Projects resumeData={resumeData}/>}
          {resumeData?.skills[0]?.name&&<Skills resumeData={resumeData}/>}
        </div>

      </div>

      

    
    </div>
  )
}

export default Preview
