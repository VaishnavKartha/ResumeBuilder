import React, { createContext, useEffect, useState } from 'react'
import { useTheme } from '../hooks/useTheme';
import { axiosInstance } from '../axios/axiosInstance';
export const Theme=createContext();
const ThemeContext = ({children}) => {
  const [themes,setThemes]=useState([]);
  const [currentTheme,setCurrentTheme]=useState();
  const getAllColors=async()=>{
        try {
            const {data}=await axiosInstance.get("/color");
            console.log(data[0].palattes);
            if(data.length){
                setThemes(data[0].palattes);
            }
        } catch (error) {
            console.log(error.message);
        }
    }

    const changeTheme=(theme)=>{
      setCurrentTheme(theme);
      localStorage.setItem("Theme",JSON.stringify(theme))
    }
  useEffect(()=>{
    
    getAllColors()
    const localTheme=JSON.parse(localStorage.getItem("Theme"));
    if(localTheme){
      setCurrentTheme(localTheme);
    }


  },[])
  return (
    <Theme.Provider value={{themes,setThemes,currentTheme,changeTheme}}>{children}</Theme.Provider>
  )
}

export default ThemeContext

