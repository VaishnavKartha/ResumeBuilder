import { useContext, useState } from "react";
import { axiosInstance } from "../axios/axiosInstance"
import { AuthContext } from "../Context/userContext";
import { useCallback } from "react";
import toast from "react-hot-toast";

export const useAuth=()=>{
    const {setAuthUser,token,setToken,setLoading}=useContext(AuthContext);
    const [error,setError]=useState();

    const checkAuth = useCallback(async () => {
    try {
      const token =localStorage.getItem("jToken");
      if(token){
        setToken(true);
        axiosInstance.defaults.headers.common["Authorization"]=`${token}`;
        const {data}=await axiosInstance.get("/auth/data");
        setAuthUser(data);
        console.log(data);
      }

      
      
    } catch (error) {
      console.log("Error in checkAuth", error.message);
      setToken(false);
    } 
  }, [setAuthUser,setToken])

   const signUp=async(userData)=>{
        try {
            //setSigningIn(true);
            const response=await axiosInstance.post('/auth/signup',userData);
            console.log(response)
            setAuthUser(response.data);
            
            localStorage.setItem("jToken",response.data.token);
            setToken(true);
            toast.success("Account Created Successfully")
            
           // console.log(response.data);
            
        } catch (error) {
            
            //console.log("error in signUp",error.message);
            const errorMsg=error.response?.data.message || "Something went Wrong!"
            toast.error(errorMsg);
            setError(errorMsg)
            setAuthUser(null);
            
        }
        
        
       
    }

    const signIn=async(userData)=>{
        try {
            //setSigningIn(true);
            setLoading(true)
            const response=await axiosInstance.post('/auth/signin',userData);
            setAuthUser(response.data);
            localStorage.setItem("jToken",response.data.token);
            
            toast.success("Login Successfully")
            
           // console.log(response.data);
            
        } catch (error) {
            toast.error(error.message)
            console.log()
            console.log("error in signin",error.message);
            setAuthUser(null);
        }
        finally{
          setLoading(false);
        }
        
        
       
    }

    const logout=()=>{
      try {
        setAuthUser(null);
        localStorage.removeItem("jToken");
      } catch (error) {
        toast.error(error.message);
      }

    }

  return {checkAuth,signUp,signIn,logout,error}

}

