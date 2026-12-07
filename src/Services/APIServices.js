import axiosInstance from "../API/AxiosInstance";

export const registerAPI=async(reqBody)=>{
    return await axiosInstance.post('/api/user',reqBody) 
} 

export const loginAPI=async(reqBody)=>{
    return await axiosInstance.get('/api/login',reqBody) 
} 

