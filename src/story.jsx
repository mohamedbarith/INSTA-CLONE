import React from 'react'
import Usefetch from './usefetch.jsx'
import { useNavigate } from 'react-router-dom'

function Story() {
    const [data,error]=Usefetch("http://localhost:3000/feeds")
    const navigate=useNavigate()
    let tot=data.length
  return (
    <div className='str d-flex flex-row gap-2 justify-content-center m-2 mt-4' >
        {data.map((story)=>
        <div className='d-flex flex-column align-items-center m-2 ' onClick={()=>navigate("/story/"+story.id+"/"+tot)} key={story.id}>
            <img className="story rounded-circle " src={story.profilePic} alt="" />
            <h6 className='fs-6 mt-2'>{story.username}</h6>
        </div>)}
      
    </div>
  )
}

export default Story
