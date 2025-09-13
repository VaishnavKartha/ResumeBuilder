import React, { useEffect, useState } from 'react'
import EducationData from './EducationData'
import { DeleteIcon, Trash2 } from 'lucide-react';
/*
education:[
        {
            degree:"",
            institution:"",
            startDate:"",
            endDate:"",
        },
    ],

*/ 
const Experience = ({resumeData,setResumeData}) => {
  const [experienceList, setExperienceList] = useState([
        {
            company:"",
            role:"",
            startDate:"",
            endDate:"",
            description:""
        },
    ]);

  useEffect(()=>{
      
        setExperienceList([...resumeData.workExperience])
      
    },[])

  const handleClick = () => {
    setExperienceList([...experienceList, {
            company:"",
            role:"",
            startDate:"",
            endDate:"",
          description:"",}]);
  };

  const handleChange=(index,field,value)=>{
    const updatedList=experienceList.map((item,idx)=>{
      if(index===idx){
        return {...item,[field]:value}
      }
      return item
    })

    setExperienceList(updatedList);


  }


  const saveExperienceDetails=()=>{
    setResumeData({...resumeData,workExperience:experienceList})
  }

  const deleteField=(index)=>{
    const updatedList=experienceList.filter((item,idx)=>index!==idx);
    setExperienceList(updatedList);
    //setResumeData({...resumeData,workExperience:updatedList});

  }

 
  console.log(resumeData);
  return (
    <div>
      <div className=''>
        <h1 className='text-3xl font-semibold text-purple-500'>Work Experience</h1>
        {experienceList?.map((item,index)=>{
          return <div className='mt-20 relative' key={index}>
              {index>=1 && <div className='absolute right-0 top-0 cursor-pointer' onClick={()=>deleteField(index)}><Trash2 size={"20px"} stroke='red'/></div>}
              <div className='grid grid-cols-2 gap-2 mb-8'>
                <div className='flex flex-col'>
                  <label>Company</label>
                  <input
                  type='text'
                  value={item.company}
                  onChange={(e)=>handleChange(index,'company',e.target.value)}
                  placeholder=''
                  className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'
                  />
                </div>

                <div className='flex flex-col'>
                  <label>Job Role</label>
                  <input
                  type='text'
                  value={item.role}
                  onChange={(e)=>handleChange(index,'role',e.target.value)}
                  placeholder=''
                  className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'
                  />
                </div>

              </div>


              <div className='grid grid-cols-2 gap-2'>
                <div className='flex flex-col'>
                  <label>Date Started</label>
                  <input
                  type='month'
                  value={item.startDate}
                  onChange={(e)=>handleChange(index,'startDate',e.target.value)}
                  placeholder='eg.2022-07'
                  className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'
                  />
                </div>

                <div className='flex flex-col'>
                  <label>End Date</label>
                  <input
                  type='month'
                  value={item.endDate}
                  onChange={(e)=>handleChange(index,'endDate',e.target.value)}
                  placeholder='eg.2026-07'
                  className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'
                  />
                </div>

              </div>

              <div className='flex flex-col pt-8'>
                <label>Description</label>
                <textarea
                type='text'
                value={item.description}
                className='rounded-[4px] px-1 border border-gray-400/60 outline-none'
                onChange={(e)=>handleChange(index,'description',e.target.value)}
                placeholder='give a brief description about your job role'/>
              </div>
          </div>
        })}
        


        
        <div className='flex justify-between'>
          <button onClick={handleClick} className='mt-4 bg-purple-500 px-4 py-2 text-white rounded-sm cursor-pointer'>Add More</button>
          <button onClick={saveExperienceDetails}  className='mt-4 bg-purple-500 px-4 py-2 text-white rounded-sm cursor-pointer'>save</button>

        </div>
      </div>
    </div>
  );
};

export default Experience;
