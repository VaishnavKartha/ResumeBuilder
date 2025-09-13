import { useContext } from "react";
import { axiosInstance } from "../axios/axiosInstance"
import { Theme } from "../Context/ThemeContext";

export const useTheme=()=>{
    const {setThemes}=useContext(Theme)
    

    return {getAllColors}
}