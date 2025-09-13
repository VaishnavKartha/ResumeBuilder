import React, { useEffect, useRef, useState } from 'react'
import Details from '../Components/Details'
import Preview from '../Components/Preview'
import { PencilIcon } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useResume } from '../hooks/useResume'

const EditResume = () => {
  const inputRef=useRef(null);
  const [isFocus,setIsFocus]=useState(false);
  const {resumeid}=useParams();
  const {getResumeById,updateResumeById}=useResume();
  useEffect(()=>{
    if(isFocus){
      inputRef.current.focus();
    }
    else{
      inputRef.current.blur();
    }
  },[isFocus])


  useEffect(()=>{
    const fetchById=async()=>{
      const resumeInfo=await getResumeById(resumeid);
      console.log(resumeInfo)
      setResumeData(resumeInfo);
    }

    fetchById();
    
    
  },[])

  const saveChanges=()=>{
    updateResumeById(resumeid,resumeData)

  }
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
  })
  return (
    <div className=' flex flex-col'>
      <div className='flex mb-12 mt-4 px-4 justify-between'>

        <div className='flex gap-2'>
          <input
          ref={inputRef}
          type='text'
          readOnly={!isFocus}
          value={resumeData.title}
          placeholder='title'
          className={`${isFocus?"outline-1 outline-purple-500/70":"outline-none"}`}
          onChange={(e)=>setResumeData({...resumeData,title:e.target.value})}/>
          <PencilIcon onClick={()=>setIsFocus(!isFocus)}/>
        </div>

      
      </div>
      <div className='grid grid-cols-1 xl:grid-cols-2 px-4 gap-4'>
        <Details resumeData={resumeData} setResumeData={setResumeData} saveChanges={saveChanges}/>
        <Preview resumeData={resumeData} setResumeData={setResumeData}/>
      </div>
      
    </div>
  )
}

export default EditResume
