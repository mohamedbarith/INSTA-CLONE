import React, { useState, useEffect } from 'react'
import axios from 'axios'

function Profile() {
    const [data,setdata]=useState(null)
    const [alert,setalert]=useState(null)
    const [followers,setfollowers]=useState(null)
    useEffect(()=>{
        axios.get("http://localhost:3000/profile").then((res)=>setdata(res.data)).catch((err)=>console.log(err))
        axios.get("http://localhost:3000/followers").then((res)=>setfollowers(res.data)).catch((err)=>console.log(err))
    },[])
    
    function Handleonchange(event){setdata(prev=>({...prev ,[event.target.name]:event.target.value}))}
    const Handleonclick=async()=>{ axios.put("http://localhost:3000/profile",data).then((res)=>setalert("updated")).catch((err)=>console.log(err))}
  return (
    <div>
      {data ?(
        <div className='d-flex flex-column m-3 align-items-center  '>
            <img className="pp rounded-circle "src={data.profilePic} alt="" />
            <h1>{data.username}</h1>
            <div className='d-flex flex-column m-3 align-items-center gap-4'>
            <input onChange={Handleonchange} className='form-control' name='username' type="text" value={data.username} />

            <input onChange={Handleonchange} className='form-control' type="text"  name="profilePic"value={data.profilePic} />

            <button onClick={Handleonclick} className='btn btn-primary'>Update</button>
            {alert && <div className='text-success'>{alert}</div>}
            
            <h1>FOLLOWERS</h1>
            {followers && followers.map((follower)=><div key={follower.id} className='w-100 d-flex gap-3 align-items-center  '>
                <img className="fl rounded-circle "src={follower.profilePic} alt="" />
                <h3>{follower.username}</h3>
            </div>)}
            
        </div>
        </div>
       
      ) : (
        <div>LOADING...</div>
      )
    }
    </div>
  )
}

export default Profile
