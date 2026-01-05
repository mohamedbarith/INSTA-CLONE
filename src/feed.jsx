import React from 'react'



function feed(props) {
  


  return (<>
    

    <div className=' m-2 p-3 d-flex  align-items-center flex-column'>
       
        <div>
          <div className='d-flex flex-row  gap-1 mb-3'>
          <img className="dp rounded-circle"src={props.pic} alt="" />
          <h6 className='fs-6 mt-2'>{props.user} . </h6>
          <div className='text-primary fs-6 mt-2 '>Follow</div>  
        </div>
          <img className='post' src={props.image} alt="" />

          <div className='d-flex flex-row gap-2 fs-4 mt-2'>
            <i className="bi bi-heart"></i>
            <i className="bi bi-chat"></i>
            <i className="bi bi-send"></i>
          </div>
          <h5 className='mt-2 mb-2'>{props.likes} Likes</h5>
          <div>{props.cap}</div>

        </div>
    </div>
    </>
  )
}

export default feed
