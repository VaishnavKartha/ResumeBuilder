import React, { createContext, useState } from 'react'
export const Data=createContext();
const ResumeContext = ({children}) => {
    const [resumes,setResumes]=useState([]);
  return <Data.Provider value={{resumes,setResumes}}>{children}</Data.Provider>
}

export default ResumeContext
