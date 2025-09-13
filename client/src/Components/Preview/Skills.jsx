import { Calendar1Icon } from 'lucide-react'
import React, { useContext } from 'react'
import { Theme } from '../../Context/ThemeContext'

const Skills = ({resumeData}) => {
    const {currentTheme}=useContext(Theme)
  return (
    <div className='pt-8'>
      <div>
        <h1 className='text-xl text-center border-b-4 font-semibold pb-4'>Skills</h1>

        <div className='grid grid-cols-1 gap-2 items-center'>

            {resumeData.skills?.map((skill,index)=>{
                return skill.name&&<div key={index} className='pb-8 flex justify-between'>
                    <h2 className='text-md font-semibold'>{skill.name}</h2>
                    
                    <div className='flex gap-1'>
                        {skill.progress>0&&Array(5).fill().map((_,idx)=>{
                            return <div style={{background:idx<=skill.progress-1?currentTheme?.secondary||"purple":"transparent"}} className={` h-4 w-4 border border-gray-400`} key={idx}></div>
                        })}
                    </div>

                    

                    
                </div>
            })}
        </div>
      </div>
    </div>
  )
}

export default Skills
