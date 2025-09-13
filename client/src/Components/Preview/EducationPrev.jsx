import { Calendar1Icon } from 'lucide-react'
import React from 'react'

const EducationPrev = ({resumeData}) => {
    const formatDate=(date)=>{
        const newDate=new Date(date);
        return newDate.toLocaleDateString('en-Us',{year:'numeric',month:'short'})
    }
  return (
    <div className='pt-8'>
      <div>
        <h1 className='text-xl font-semibold pb-4'>Education</h1>

        {resumeData.education?.map((exp,index)=>{
            return <div key={index} className='pb-8'>
                <h2 className='text-md font-semibold'>{exp.degree}</h2>
                <p className='text-sm font-semibold'>{exp.institution} </p>

                {exp.startDate&&<div className='flex text-[12px]'>
                    {<p>{formatDate(exp.startDate)}</p>}
                    {exp.endDate?<p>-{formatDate(exp.endDate)}</p>:"  Present"}
                </div>}

                
            </div>
        })}
      </div>
    </div>
  )
}

export default EducationPrev
