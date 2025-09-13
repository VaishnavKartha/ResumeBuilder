import { useCallback, useContext } from "react";
import { axiosInstance } from "../axios/axiosInstance"
import { Data } from "../Context/resumeContext";

export const useResume=()=>{
    const {setResumes,resumes}=useContext(Data);
    const fetchResumes=useCallback(async()=>{
        const token=localStorage.getItem("jToken");
        if(token){
            axiosInstance.defaults.headers.common["Authorization"]=token;
            const response=await axiosInstance.get("/resume");
            //console.log(response.data);
            setResumes(response.data);
            //console.log(response.data)
            
        }
        else{
            console.log("No rsumes")
            return
        }
        
    },[resumes]
)

    const addResumeTitle=async(title)=>{
        try {
            const token=localStorage.getItem("jToken");
            if(token){
                axiosInstance.defaults.headers.common["Authorization"]=token;
                const {data}=await axiosInstance.post("/resume/save",{title});
                console.log(data);
                if(data.success){
                    setResumes([...resumes,data.resume]);
                    return data.resume;
                }
                
            }
            
        } catch (error) {
            console.log(error.message)
        }


    };


    const getResumeById=async(id)=>{
        try {
            const token=localStorage.getItem("jToken");
            if(token){
                axiosInstance.defaults.headers.common["Authorization"]=token;
                const {data}=await axiosInstance.get(`/resume/${id}`);
                //console.log(data);
                if(data.success){
                    return data.resume
                }
                else{
                    return "No data"
                }
                
            }
            
        } catch (error) {
            console.log(error.message)
        }


    };

    const updateResumeById=async(id,resumeData)=>{
        try {
            const token=localStorage.getItem("jToken");
            if(token){
                axiosInstance.defaults.headers.common["Authorization"]=token;
                const {data}=await axiosInstance.put(`/resume/${id}`,resumeData);
                console.log(data);
            }
        } catch (error) {
            
        }
    }

    const deleteResumeById=async(id)=>{
        try {
            const token=localStorage.getItem("jToken");
            if(token){
                axiosInstance.defaults.headers.common["Authorization"]=token;
                const {data}=await axiosInstance.delete(`/resume/${id}`);

                if(data.success){
                    fetchResumes();
                }
                
            }
        } catch (error) {
            
        }
    }


    return {fetchResumes,addResumeTitle,getResumeById,updateResumeById,deleteResumeById}

}