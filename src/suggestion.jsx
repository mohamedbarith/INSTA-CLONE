import React from 'react'
import Usefetch from './usefetch.jsx'
function suggestion() {
    const [data,error]=Usefetch("http://localhost:3000/profile")
    const [data1,error1]=Usefetch("http://localhost:3000/suggestions")
    console.log(data1);

  return (
    <>
      {error && <div>{error}</div>}
      <div className="d-flex align-items-center mt-4">
        <img
          className="sp rounded-circle"
          src={data.profilePic}
          alt=""
        />
  
        {/* username + caption */}
        <div className="ms-2 d-flex flex-column">
          <h6 className="mb-0">{data.username}</h6>
          <p className="mb-0 text-muted">{data.username}</p>
        </div>
  
        <p className="ms-auto mb-0 text-primary ">Switch</p>
      </div>
      <div className='d-flex justify-content-between mt-3'>
        <p className='text-secondary fs-6'>Sugessted For You</p>
        <h6 className='text-small fs-6'>See All</h6>
      </div>
      
      {data1.map((pro)=>
      <div key={pro.id} className="d-flex align-items-center mt-3">
        <img
          className="sp rounded-circle"
          src={pro.profilePic}
          alt=""
        />
  
        {/* username + caption */}
        <div className="ms-2 d-flex flex-column">
          <h6 className="mb-0">{pro.username}</h6>
          <p className="mb-0 text-muted">{pro.username}</p>
        </div>
  
        <p className="ms-auto mb-0 text-primary ">Follow</p>
      </div>)}
  </>
  
  )
}

export default suggestion
