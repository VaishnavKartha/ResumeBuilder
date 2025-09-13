import React, { useEffect, useState } from 'react'
import EducationData from './EducationData'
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
const Education = ({resumeData,setResumeData}) => {
  const [educationList, setEducationList] = useState([{ degree:"",
            institution:"",
            startDate:"",
            endDate:"", }]);

  useEffect(()=>{
    if(resumeData.education.length){
      setEducationList([...resumeData.education])
    }
  },[resumeData.education])
  const handleClick = () => {
    setEducationList([...educationList, {
            degree:"",
            institution:"",
            startDate:"",
            endDate:"",}]);
  };

  const handleChange=(index,field,value)=>{
    const updatedList=educationList.map((item,idx)=>{
      if(index===idx){
        return {...item,[field]:value}
      }
      return item
    })

    setEducationList(updatedList);


  }


  const saveEducationalDetails=()=>{
    setResumeData({...resumeData,education:educationList})
  }

 
  console.log(resumeData);
  return (
    <div>
      <div className=''>
        <h1 className='text-3xl font-semibold text-purple-500'>Educational Details</h1>
        {educationList?.map((item,index)=>{
          return <div className='mb-20' key={index}>
              <div className='grid grid-cols-2 gap-2 mb-8'>
                <div className='flex flex-col'>
                  <label>Institution</label>
                  <input
                  type='text'
                  value={item.institution}
                  onChange={(e)=>handleChange(index,'institution',e.target.value)}
                  placeholder='eg. IIT Bombay'
                  className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'
                  />
                </div>

                <div className='flex flex-col'>
                  <label>Degree</label>
                  <input
                  type='text'
                  value={item.degree}
                  onChange={(e)=>handleChange(index,'degree',e.target.value)}
                  placeholder='eg.Btech'
                  className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'
                  />
                </div>

              </div>


              <div className='grid grid-cols-2 gap-2'>
                <div className='flex flex-col'>
                  <label>Date Started</label>
                  <input
                  type='text'
                  value={item.startDate}
                  onChange={(e)=>handleChange(index,'startDate',e.target.value)}
                  placeholder='eg.2022-07'
                  className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'
                  />
                </div>

                <div className='flex flex-col'>
                  <label>End Date</label>
                  <input
                  type='text'
                  value={item.endDate}
                  onChange={(e)=>handleChange(index,'endDate',e.target.value)}
                  placeholder='eg.2026-07'
                  className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'
                  />
                </div>

              </div>
          </div>
        })}
        


        
        <div className='flex justify-between'>
          <button onClick={handleClick} className='mt-4 bg-purple-500 px-4 py-2 text-white rounded-sm cursor-pointer'>Add More</button>
          <button onClick={saveEducationalDetails}  className='mt-4 bg-purple-500 px-4 py-2 text-white rounded-sm cursor-pointer'>save</button>

        </div>
      </div>
    </div>
  );
};

export default Education;
