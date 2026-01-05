import React from 'react'
import { useEffect, useState } from 'react'


function Usefetch(url,id) {
    const [data,setdata]=useState([])
  const [error,seterror]=useState(null)
  useEffect(()=>{
    fetch(url).then((res)=>res.json()).then((dt)=>setdata(dt)).catch((err)=>seterror(err.message))
},[id])
  return [data,error]
}

export default Usefetch 