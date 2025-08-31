import axios from 'axios'
import axiosInstance from '../utils/axiosInstance'

export const loginUser = async(email,password)=>{
  const {data} =  await axiosInstance.post('/api/auth/login', { email,password }) //cors ki chepthunam eekadaiki po ani
  return data
}
export const registerUser = async(name,email,password)=>{
  const {data} =  await axiosInstance.post('/api/auth/register', { name,email,password }) //cors ki chepthunam eekadaiki po ani
  return data
}
export const logoutUser = async()=>{
  const {data} =  await axiosInstance.get('/api/auth/logout')
  return data
}
export const getCurrUser = async()=>{
  const {data} = await axiosInstance.get("/api/auth/me")
  return data
}
export const getAllUserUrls = async ()=>{
  const {data} = await axiosInstance.get("/api/user/urls")
  return data
}