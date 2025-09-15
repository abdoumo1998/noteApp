import React from 'react'
import { Navigate } from 'react-router'

export default function ProtectRoute({children}) {
    // token or not to be
    if(localStorage.getItem("token")){
          return  children
    
  
    }else{
       return <Navigate to={"/login"}/>
    }

}
