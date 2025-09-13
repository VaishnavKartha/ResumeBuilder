import { Trash2 } from 'lucide-react';
import React, { useEffect, useState } from 'react'

const ProjectDetails = ({resumeData,setResumeData}) => {
    const [projectList,setProjectList]=useState([
        {
            title:"",
            description:"",
            github:"",
            liveDemo:"",
        },]);
    useEffect(()=>{
        if(resumeData.projects.length){
          setProjectList([...resumeData.projects])  
        }
      },[resumeData.projects])
    const addMore=()=>{
        setProjectList([...projectList,{title:"",description:"",github:"",liveDemo:""}])
    }

    const handleChange=(index,field,value)=>{
    const updatedList=projectList.map((item,idx)=>{
      if(index===idx){
        return {...item,[field]:value}
      }
      return item
    })

    setProjectList(updatedList);


  }

  const saveProjectDetails=()=>{
    setResumeData({...resumeData,projects:projectList})
  }

   const deleteField=(index)=>{
    const updatedList=projectList.filter((item,idx)=>index!==idx);
    setProjectList(updatedList);
    //setResumeData({...resumeData,workExperience:updatedList});

  }

  console.log(resumeData)
  return (
    <div>
        <div>
            {<h1 className='text-3xl font-semibold text-purple-400'>Projects</h1>}

            {projectList?.map((item,index)=>{
                return <div className='mt-16 flex flex-col gap-12 relative' key={index}>
                        {index>=1 && <div className='absolute right-0 top-0 cursor-pointer' onClick={()=>deleteField(index)}><Trash2 size={"20px"} stroke='red'/></div>}

                    <div className='flex flex-col'> 
                        <label>Project Title</label>
                        <input
                        type='text'
                        value={item.title}
                        onChange={(e)=>handleChange(index,'title',e.target.value)}
                        className='pl-[4px] outline-0 border border-gray-400/40'/>
                    </div>


                    <div className='flex flex-col'>
                        <label>Description</label>
                        <textarea
                        type='text'
                        value={item.description}
                        onChange={(e)=>handleChange(index,'description',e.target.value)}
                        className='pl-[4px] outline-0 border border-gray-400/40'/>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                        <div className='flex flex-col'>
                            <label>Github Link</label>
                            <input
                            type='text'
                            value={item.github}
                            onChange={(e)=>handleChange(index,'github',e.target.value)}
                            className='pl-[4px] outline-0 border border-gray-400/40'/>
                        </div>

                        <div className='flex flex-col'>
                            <label>Live Demo Link</label>
                            <input
                            type='text'
                            value={item.liveDemo}
                            onChange={(e)=>handleChange(index,'liveDemo',e.target.value)}
                            className='pl-[4px] outline-0 border border-gray-400/40'/>
                        </div>
                    </div>
                </div>
            })}

            <div className='flex justify-between'>
                <button onClick={addMore} className='mt-4 bg-purple-500 px-4 py-2 text-white rounded-sm cursor-pointer'>Add More</button>
                <button onClick={saveProjectDetails}  className='mt-4 bg-purple-500 px-4 py-2 text-white rounded-sm cursor-pointer'>save</button>


            </div>
        </div>
      
    </div>
  )
}

export default ProjectDetails
