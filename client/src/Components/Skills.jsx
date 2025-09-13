import React, { useEffect, useState } from 'react'

const Skills = ({resumeData,setResumeData}) => {
  const [skills,setSkills]=useState([
        {
            name:"",
            progress:0
        }])

  useEffect(()=>{
    setSkills([...resumeData.skills])
  },[])
  //const [count,setCount]=useState(0);

  const addMoreSkills=()=>{
    setSkills([...skills,
        {
            name:"",
            progress:0
        }])
  }


  const handleChange=(index,field,value)=>{
    const updatedSkills=skills.map((skill,idx)=>{
      if(index===idx){
        return {...skill,[field]:value}
      }
      return skill
    })

    setSkills(updatedSkills);
  }

  const handleProgress=(index,idx)=>{
    const updatedSkills=skills.map((skill,i)=>{
      if(index==i){
        if(skill.progress===idx){
          return {...skill,progress:idx-1}
        }
        return {...skill,progress:idx}
      }
      return skill
    })

    setSkills(updatedSkills);
  }

  const saveResumeData=()=>{
    setResumeData({...resumeData,skills:skills})
  }

  console.log(resumeData);

  return (
    <div>
      {skills?.map((skill,index)=>{
        return <div key={index} className='grid grid-cols-1 md:grid-cols-2 gap-2 border border-gray-400/40 mt-8 p-4'>
          <div className='flex flex-col'>
            <h2 className='pb-2'>Skill Name</h2>
            <input
            type='text'
            value={skill.name}
            onChange={(e)=>handleChange(index,'name',e.target.value)}
            className='outline-0  border border-gray-500/30 h-8 pl-2'
            placeholder='skill'/>
          </div>

          <div className='flex flex-col'>
            <h2 className='pb-2'>Proficiency {`(${skill.progress}/5)`}</h2>
            <div className='flex gap-2'>
              {Array(5).fill().map((_,idx)=>{
                return <span onClick={()=>handleProgress(index,idx+1)} key={idx} className={`${idx<skill.progress?"bg-violet-500/80":"border border-gray-400/40"} h-4 w-4 `}></span>
                
              })}
            </div>
          </div>
          
        </div>
      })}

      <div className='flex justify-between'>
        <button onClick={addMoreSkills} className='mt-4 bg-purple-500 px-4 py-2 text-white rounded-sm cursor-pointer'>Add More</button>
        <button  onClick={saveResumeData} className='mt-4 bg-purple-500 px-4 py-2 text-white rounded-sm cursor-pointer'>save</button>
      </div>
    </div>
  )
}

export default Skills
