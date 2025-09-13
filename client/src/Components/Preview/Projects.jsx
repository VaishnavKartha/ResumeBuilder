import { Calendar1Icon, CatIcon, Link2 } from 'lucide-react'
import React from 'react'

const Projects = ({resumeData}) => {
    
  return (
    <div className='pt-8'>
      <div>
        <h1 className='text-xl text-center border-b-4 font-semibold pb-4'>Projects</h1>

        {resumeData.projects?.map((project,index)=>{
            return <div key={index} className='pb-8'>
                <h2 className='text-md font-semibold'>{project.title}</h2>
                <p className='text-sm '>{project.description} </p>

                {(project.github || project.liveDemo)&&<div className='flex justify-between pt-2'>
                    {project.github&&<div className='flex gap-1.5 items-center'>
                        <CatIcon size={"15px"}/>
                        <p>{project.github}</p>
                    </div>}

                    {project.liveDemo&&<div className='flex gap-1.5 items-center'>
                        <Link2 size={"15px"}/>
                        <p>{project.liveDemo}</p>
                    </div>}
                </div>}

                

                
            </div>
        })}
      </div>
    </div>
  )
}

export default Projects
