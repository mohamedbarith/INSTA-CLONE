import React from 'react'
import './App.css'
import Sidebar from './sidebar.jsx'
import Feed from './feed.jsx'
import { useEffect, useState } from 'react'
import Usefetch from './usefetch.jsx'
import Suggestion from './suggestion.jsx'
import Story from './story.jsx'

function App() {
const [data,error]=Usefetch("http://localhost:3000/feeds")
  
const items=data.map((item)=><Feed key={item.id} user={item.username} pic={item.profilePic}  image={item.image} likes={item.likes} time={item.timestamp} comm={item.comments} cap={item.caption} />)

  return (
    <>
    {error && <div>{error}</div>}
      <div className='d-flex vh-100 '>
        <div className='w-20'><Sidebar/></div>
        <div className='content'><div><Story/></div>{items}</div>
        <div className='sugession'><Suggestion/></div>
      </div>

    </>
  )
}

export default App
