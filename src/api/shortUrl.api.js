import axios from 'axios'
import axiosInstance from '../utils/axiosInstance'

export const createShortUrl = async(Url)=>{
  const {data} =  await axiosInstance.post('/api/create', { url: Url }) //cors ki chepthunam eekadaiki po ani

  return data.shortUrl
}