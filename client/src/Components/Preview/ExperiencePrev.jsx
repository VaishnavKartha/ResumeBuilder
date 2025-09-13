import { Calendar1Icon } from 'lucide-react'
import React from 'react'

const ExperiencePrev = ({resumeData}) => {
    const formatDate=(date)=>{
        const newDate=new Date(date);
        return newDate.toLocaleDateString('en-Us',{year:'numeric',month:'short'})
    }
  return (
    <div>
      <div>
        <h1 className='text-center text-xl font-semibold border-b-4 pb-4'>Work Experience</h1>

        {resumeData.workExperience?.map((exp,index)=>{
            return <div key={index} className='pt-12'>
                <h2 className='text-lg font-semibold'>{exp.role}</h2>
                <p className='text-sm font-semibold'>{exp.company} </p>

                {exp.startDate&&<div className='flex justify-end gap-1 '>
                    {<p>{formatDate(exp.startDate)}</p>}
                    {exp.endDate?<p>-{formatDate(exp.endDate)}</p>:"  Present"}
                </div>}

                <div className='pt-2'>
                    <p>{exp.description}</p>
                </div>
            </div>
        })}
      </div>
    </div>
  )
}

export default ExperiencePrev
