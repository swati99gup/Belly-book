import axios from 'axios'
import React, { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setAllShops, setUserData } from '../redux/userSlice'
import { setMyShopData } from '../redux/ownerSlice'

function getAllShops() {
const dispatch=useDispatch()
useEffect(()=>{
 const fetchShops=async ()=>{
    const result=await axios.get(`${serverUrl}/api/shop/getall`,{withCredentials:true})
    if(result){
     dispatch(setMyShopData(result.data))
    }
    
 }
 fetchShops() 
},[])
}

export default getAllShops
