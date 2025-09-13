import React, { useContext } from 'react'
import { Theme } from '../Context/ThemeContext'

const ColorPicker = ({showColors,setShowColors}) => {
    const {themes,setThemes,changeTheme}=useContext(Theme)
    
  return (
    <div className={`absolute z-50  p-4 bg-white  transform ${
        showColors ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      } transition-all duration-700 ease-in-out`}>
        
        <div className=''>
            {themes.length&&themes?.map((theme,index)=>{
               
                return <div onClick={()=>{changeTheme(theme);setShowColors(false)}} key={index} className=' cursor-pointer flex w-[300px] h-[100px] overflow-scroll pb-4 rounded-lg'>
                    
                    <div style={{width:`100px`,background:`${theme.background}`}} className=''/>
                    <div style={{width:`100px`,background:`${theme.secondary}`}} className='h-full'/>
                    <div style={{width:`100px`,background:`${theme.text}`}} className='h-full'/>
                    
                </div>
            })}
        </div>
      
    </div>
  )
}

export default ColorPicker
