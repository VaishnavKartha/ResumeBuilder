import React, { useContext, useEffect, useState } from 'react'
import Preview from '../Components/Preview'
import { useParams } from 'react-router-dom'
import { useResume } from '../hooks/useResume';
import { Theme } from '../Context/ThemeContext';
import PersonalPreview from '../Components/Preview/PersonalPreview';
import EducationPrev from '../Components/Preview/EducationPrev';
import ExperiencePrev from '../Components/Preview/ExperiencePrev';
import Projects from '../Components/Preview/Projects';
import Skills from '../Components/Preview/Skills';


const ViewResume = () => {
  const {resumeid}=useParams();
  const {getResumeById}=useResume();
  const {currentTheme}=useContext(Theme)
  const [resumeData,setResumeData]=useState({
      title:"",
      thumbnailLink:"",
      profileInfo:{
          profileImg:null,
          previewUrl:"",
          fullName:"",
          designation:"", 
          summary:"",
  
      },
      contactInfo:{
          email:"",
          phone:"",
          location:"",
          linkedIn:"",
          github:"",
          website:"",
      },
      workExperience:[
          {
              company:"",
              role:"",
              startDate:"",
              endDate:"",
              description:""
          },
      ],
      education:[
          {
              degree:"",
              institution:"",
              startDate:"",
              endDate:"",
          },
      ],
      skills:[
          {
              name:"",
              progress:0
          },
  
      ],
  
      projects:[
          {
              title:"",
              description:"",
              github:"",
              liveDemo:"",
          },
      ],
  
      certifications:[
          {
              title:"",
              issuer:"",
              year:"",
          },
      ],
  
      languages:[
          {
              name:"",
              progress:0,
          },
      ],
      interests:[""],
    });
  useEffect(()=>{
    const fetch=async()=>{
      const resume= await getResumeById(resumeid);
      console.log(resume)
      if(resume){
        setResumeData(resume);
    }
    }
    fetch();
  },[])

  const printResume=()=>{
    window.print();
  }
  return (
    <div className=''>

      <div id='no-print'>
        <button onClick={printResume} className='bg-purple-500 text-white rounded-sm px-2 py-1'>Download</button>
      </div>
      
      <div style={{"--font-color":currentTheme?.text||"blue"}} className='flex text-[var(--font-color)] min-h-screen xl:w-[1240px] mx-auto '>
          
        <div className={`p-4 w-[300px] bg-[color:var(--theme-bg)]/30 `} style={{"--theme-bg":currentTheme?.background||"purple"}}>
          <PersonalPreview resumeData={resumeData}/>
          <EducationPrev resumeData={resumeData}/>

        </div>

        <div className='p-4 '>
          {resumeData?.workExperience[0]?.company&&<ExperiencePrev resumeData={resumeData}/>}
          <Projects resumeData={resumeData}/>
          <Skills resumeData={resumeData}/>
        </div>

      </div>
    </div>
  )
}

export default ViewResume
