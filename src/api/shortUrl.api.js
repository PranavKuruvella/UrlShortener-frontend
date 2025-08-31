import axios from 'axios'
import axiosInstance from '../utils/axiosInstance'

export const createShortUrl = async(Url,slug)=>{
  const {data} =  await axiosInstance.post('/api/create', { url: Url,slug }) //cors ki chepthunam eekadaiki po ani

  return data.shortUrl
}