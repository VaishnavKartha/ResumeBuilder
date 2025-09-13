import React from 'react'

const UserDetails = ({resumeData,setResumeData}) => {
    console.log(resumeData);
  return (
    <div className=''>
        <div>
            <h1 className='text-3xl font-semibold border-b border-gray-500/40 text-purple-500'>
                Personal Details
            </h1>

            <form className='pt-8 flex flex-col gap-4'>
                <div className='flex flex-col'>
                    <label>Name</label>
                    <input 
                    placeholder='your name'
                    value={resumeData.profileInfo.fullName}
                    onChange={(e)=>setResumeData({...resumeData,profileInfo:{...resumeData.profileInfo,fullName:e.target.value}})}
                    className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'
                    type='text'/>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                    <div className='flex flex-col'>
                        <label>Phone</label>
                        <input
                        type='text'
                        value={resumeData.contactInfo.phone}
                        onChange={(e)=>setResumeData({...resumeData,contactInfo:{...resumeData.contactInfo,phone:e.target.value}})}
                        placeholder='mobile number'
                        className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'/>
                    </div>

                    <div className='flex flex-col'>
                        <label>email</label>
                        <input
                        type='text'
                        value={resumeData.contactInfo.email}
                        onChange={(e)=>setResumeData({...resumeData,contactInfo:{...resumeData.contactInfo,email:e.target.value}})}
                        placeholder='email'
                        className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'/>
                    </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                    <div className='flex flex-col'>
                        <label>Location</label>
                        <input
                        type='text'
                        value={resumeData.contactInfo.location}
                        onChange={(e)=>setResumeData({...resumeData,contactInfo:{...resumeData.contactInfo,location:e.target.value}})}
                        placeholder='location'
                        className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'/>
                    </div>

                    <div className='flex flex-col'>
                        <label>Designation</label>
                        <input
                        type='text'
                        value={resumeData.profileInfo.designation}
                        onChange={(e)=>setResumeData({...resumeData,profileInfo:{...resumeData.profileInfo,designation:e.target.value}})}
                        placeholder='eg.Full Stack Developer....'
                        className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none'/>
                    </div>
                </div>


                <div className='flex flex-col'>
                    <label>LinkedIn</label>
                    <input
                    type='text'
                    placeholder='LinkedIn link'
                    value={resumeData.contactInfo.linkedIn}
                    onChange={(e)=>setResumeData({...resumeData,contactInfo:{...resumeData.contactInfo,linkedIn:e.target.value}})}
                    className='py-[4px] rounded-[4px] px-1 border border-gray-400/60 outline-none pt-4'/>
                </div>


                <div className='flex flex-col'>
                    <label>Summary</label>
                    <textarea
                    type='text'
                    placeholder='write a short summary about yourself'
                    value={resumeData.profileInfo.summary}
                    onChange={(e)=>setResumeData({...resumeData,profileInfo:{...resumeData.profileInfo,summary:e.target.value}})}
                    className=' rounded-[4px] px-1 border border-gray-400/60 outline-none pt-4'/>
                </div>
                
            </form>
        </div>
      
    </div>
  )
}

export default UserDetails
