import React, { useState } from 'react'
import { loginAPI } from '../Services/APIServices'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const navigate=useNavigate()
    const [userLogin,setUserLogin]=useState({
        email:'',
        password:''
    })
    console.log(userLogin);
    

    const handlelogin=async()=>{
        try{
            const res=await loginAPI(userLogin)
            console.log(res);
            navigate('/add')
        }
        catch(err){
            console.log('error in login');
        }
    }
  return (
    <div className="flex justify-center items-center p-5">
      <div className="w-xl bg-amber-200 p-5 rounded-xl">
        <div>
            <h1>login </h1>
        </div>
        <div className="flex flex-col gap-4">
            <input onChange={(e)=>setUserLogin({...userLogin,email:e.target.value})} type="text" className="border border-gray-300 bg-white rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="email" />
            <input onChange={(e)=>setUserLogin({...userLogin,password:e.target.value})} type="text" className="border border-gray-300 bg-white rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="password" />
            <button onClick={handlelogin}>login</button>
        </div>
      </div>
    </div>
  )
}
