import React, { useState } from "react";
import { registerAPI } from "../Services/APIServices";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const navigate=useNavigate()
    const [user,setUser]=useState({
        name:'',
        email:'',
        password:'',
        phone:''
    })
    console.log(user);
    
    const handlesubmit=async()=>{
        try{
            const res=await registerAPI(user)
            console.log(res);
            navigate('/login')
        }
        catch(err){
            console.log('error while register');
        }
    }

  return (
    <div className="flex justify-center items-center p-5">
      <div className="w-xl bg-amber-200 p-5 rounded-xl">
        <div>
            <h1>Register </h1>
        </div>
        <div className="flex flex-col gap-4">
            <input onChange={(e)=>setUser({...user,name:e.target.value})} type="text" className="border border-gray-300 bg-white rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Name" />
            <input onChange={(e)=>setUser({...user,email:e.target.value})} type="text" className="border border-gray-300 bg-white rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="email" />
            <input onChange={(e)=>setUser({...user,password:e.target.value})} type="text" className="border border-gray-300 bg-white rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="password" />
            <input onChange={(e)=>setUser({...user,phone:e.target.value})} type="text" className="border border-gray-300 bg-white rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="phone" />
            <button onClick={handlesubmit}>Register</button>
        </div>
      </div>
    </div>
  );
}
