import { Navigate, Route, Routes } from "react-router-dom"
import Landing from "./pages/Landing"
import SignIn from "./pages/SignIn"
import SignUp from "./pages/SignUp"
import Navbar from "./Components/Navbar"

import { useAuth } from "./hooks/auth"
import { useContext } from "react"
import { AuthContext } from "./Context/userContext"
import { useEffect } from "react"
import Dashboard from "./Components/Dashboard"
import {Toaster} from 'react-hot-toast'
import EditResume from "./pages/EditResume"
import ViewResume from "./pages/ViewResume"

function App() {
  const {checkAuth}=useAuth();
  const {authUser,setAuthUser,token,loading}=useContext(AuthContext);
  console.log(token,authUser)
  useEffect(()=>{
    checkAuth();
  },[]);


  if(loading){
    return <div className="w-screen h-screen justify-center items-center">Loading....</div>
  }
  return (
    <>
    <Toaster/>
    {<Navbar/>}
     <Routes>
      <Route path="/" element={!authUser?<Landing/>:<Dashboard/>}/>
      <Route path="/signin" element={!authUser?<SignIn/>:<Navigate to="/dashboard"/>}/>
      <Route path="/signup" element={!authUser?<SignUp/>:<Navigate to="/dashboard" />}/>
      <Route path="/dashboard" element={authUser?<Dashboard/>:<Navigate to="/signin" />}/>
      <Route path="/dashboard/resume/:resumeid/edit" element={authUser?<EditResume/>:<Navigate to="/signin" />}/>
      <Route path="/dashboard/resume/:resumeid/view" element={authUser?<ViewResume/>:<Navigate to="/signin" />}/>
      
     </Routes>
    </>
  )
}

export default App
