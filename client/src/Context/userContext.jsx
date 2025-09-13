import React from 'react'
import { useState } from 'react';
import { createContext } from 'react'
export const AuthContext=createContext();
const UserContext = ({children}) => {
    const [authUser,setAuthUser]=useState(null);
    const [token,setToken]=useState(false);
    const [loading,setLoading]=useState(false);
  return (
    <AuthContext.Provider value={{authUser ,setAuthUser,token,setToken,loading,setLoading}}>{children}</AuthContext.Provider>
  )
}

export default UserContext
