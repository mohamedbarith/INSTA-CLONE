import React from 'react';
import usefetch from './usefetch.jsx';
import { useParams, Link, useNavigate } from 'react-router-dom';

function ViewStory() {
  const { id,tot } = useParams();
  const Navigate=useNavigate()
  const [data, error] = usefetch("http://localhost:3000/feeds/" + id,id);

  if (id>tot || id<=0){
    Navigate("/")
  }

  return (
    <>

      {error && <div>{error}</div>}

      <div className="d-flex justify-content-center align-items-center min-vh-100">
        {/* Arrows + Image wrapper */}
        <div className="d-flex align-items-center position-relative">

          {/* Left Arrow */}
          <Link to={`/story/${id-1}/${tot}`} className="me-3">
            <i className="bi bi-arrow-left-circle-fill fs-2 text-dark me-0"></i>
          </Link>

          {/* Centered Image and Profile */}
          <div className="image-wrapper d-flex flex-column">
            {/* Profile aligned to left of image */}
            <div className="d-flex align-items-center gap-2 mb-2 profile-info">
              <img className="vstory rounded-circle" src={data.profilePic} alt="Profile" />
              <h6 className="fs-6 mt-2 mb-0">{data.username}</h6>
            </div>

            {/* Image */}
            <img className="stimg" src={data.image} alt="Story" />
          </div>

          {/* Right Arrow */}
          <Link to={`/story/${Number(id)+1}/${tot}`} className="ms-3">
            <i className="bi bi-arrow-right-circle-fill fs-2 text-dark"></i>
          </Link>
        </div>
      </div>
    </>
  );
}

export default ViewStory;


