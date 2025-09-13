import { CircleUserRound, DeleteIcon, PlusSquare, Trash2Icon } from 'lucide-react'
import React, { useContext, useEffect, useState } from 'react'
import DialogBox from './DialogBox';
import { useResume } from '../hooks/useResume';
import { Data } from '../Context/resumeContext';
import { useNavigate } from 'react-router-dom';
import { Theme } from '../Context/ThemeContext';

const Dashboard = () => {
  const navigate=useNavigate();
  const [isOpen,setIsOpen]=useState(true);
  const {resumes}=useContext(Data);
  const {currentTheme}=useContext(Theme)
  const {fetchResumes,addResumeTitle,deleteResumeById}=useResume();

  const [title,setTitle]=useState("");
  const [disabled,setDisabled]=useState(true);
  useEffect(()=>{
    setIsOpen(false);
    
  },[])

  useEffect(()=>{
    fetchResumes();
    
  },[])

  useEffect(()=>{
    if(title.trim()){
      setDisabled(false)
    }
    else{
      setDisabled(true)
    }
  },[title])

  const formatDate=(date)=>{
    const newDate=new Date(date);
    return newDate.toLocaleDateString("en-Us",{day:"2-digit",month:"short",year:"numeric"})
  }

  const addResume=async()=>{
   if(!title.trim())return

   const data=await addResumeTitle(title);
   if(data){
    navigate(`/dashboard/resume/${data._id}/edit`)
   }
   
  }

  const deleteResume=(resume)=>{
    if(!resume._id){
      return
    }
    deleteResumeById(resume._id);
  }
  return (
    <div className='w-screen py-8 px-4 md:px-20 lg:px-32'>
      <div className='flex flex-col'>
        <div className='w-full border-b border-gray-400/40'>
          <h1 className='text-4xl font-bold'>My Resume</h1>
          <p className='text-purple-500 font-semibold text-md'>Create Beautiful Resume for your next Job!</p>
          
        </div>

        <div className='flex flex-wrap gap-4'>
          <div onClick={()=>setIsOpen(true)} className=' w-[200px] h-[300px] border border-dashed bg-gray-500/20 flex justify-center items-center cursor-pointer'><PlusSquare/></div>
          
          {/*fetch existing resumes and show*/}
          {resumes?.map((item)=>{
            console.log(item)
            return <div className='flex flex-col border rounded-lg border-gray-300'><div onClick={()=>navigate(`/dashboard/resume/${item._id}/edit`)} key={item._id} className='w-[200px] h-[300px] flex justify-center items-center  cursor-pointer' style={{background:currentTheme?.secondary}}>
                    <CircleUserRound size={"60%"} strokeWidth={"1px"} opacity={0.6}/>

                    
            </div>  
            <div className=''>
              <h2>{item?.title}</h2>
              <div className='flex justify-between pb-2 items-center'>
                      <p className='text-[12px] text-gray-500'>Last Updated At: <span>{formatDate(item.updatedAt)}</span></p>
                      <Trash2Icon size={"18px"} stroke='red' className='cursor-pointer' onClick={()=>deleteResume(item)}/>
              </div>
            </div>
            </div>
          })}
        
        </div>
      </div>
      {isOpen&& <DialogBox title={title} setTitle={setTitle} addResume={addResume} disabled={disabled} setDisabled={setDisabled} />}
      {isOpen&&<div onClick={()=>setIsOpen(false)} className='fixed z-10 inset-0 bg-black/30'></div>}
      

      
    </div>
  )
}

export default Dashboard
