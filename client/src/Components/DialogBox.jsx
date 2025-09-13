import React from 'react'

const DialogBox = ({title,setTitle,addResume=()=>{},disabled}) => {
  return (
    <div className='m-4 absolute top-[200px] md:left-1/3  z-50 shadow-2xl bg-white w-[300px] md:w-[40vw]'>
        <div className='m-4 flex flex-col'>
            <h1 className='text-2xl font-semibold pb-8'>Create New Resume</h1>
            <div className='flex flex-col '>
                <label>Add Title</label>
                <input 
                type='text'
                value={title}
                onChange={(e)=>setTitle(e.target.value)} 
                placeholder='eg:-my resume'
                className='rounded-md border border-gray-400/40 outline-none py-2'/>
            </div>

            <button onClick={addResume} disabled={disabled} className={`${disabled?"bg-gray-500/40 cursor-not-allowed":" bg-purple-500 cursor-pointer active:bg-purple-500/80"}  self-end border p-2 py-1 text-white rounded-md mt-4 `}>Create</button>

      </div>

    </div>
  )
}

export default DialogBox
