    import { MailIcon, PhoneCallIcon,Link2,Cat } from 'lucide-react'
    import React from 'react'

    const PersonalPreview = ({resumeData}) => {
    return (
        <div className=''>
            <div className=''>
                <div className='text-center pb-8'>
                    <h3 className='text-xl font-semibold '>{resumeData.profileInfo.fullName}</h3>
                    <h2 className='text-md'>{resumeData.profileInfo.designation}</h2>
                    <p>{resumeData.contactInfo.location}</p>
                </div>
                
            </div>

            <div className='' >
                <h1 className='text-xl font-semibold'>ABOUT ME</h1>
                <p className='break-words text-[15px] [font-weight:300]'>{resumeData.profileInfo.summary}</p>
            </div>

            <div className='pt-8 flex flex-col gap-2'>
                <div className='flex gap-1.5 items-center'>
                    <PhoneCallIcon size={"15px"}/>
                    {resumeData.contactInfo.phone}
                </div>

                <div className='flex gap-1.5 items-center'>
                    <MailIcon size={"15px"}/>
                    <p>{resumeData.contactInfo.email}</p>
                </div>

                <div className='flex gap-1.5 items-center'>
                    <Link2 size={"15px"}/>
                    {resumeData.contactInfo.linkedIn}
                </div>

                <div className='flex gap-1.5 items-center'>
                    <Cat size={"15px"}/>
                    {resumeData.contactInfo.github}
                </div>
            </div>
        
        </div>
    )
    }

    export default PersonalPreview
