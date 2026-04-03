import React from 'react'
import { useState,useEffect } from 'react';
import { useParams,Link } from 'react-router';
import { useNavigate } from 'react-router';


function viewStory() {

  const {id,tot} = useParams();

  const[stories,setStories] = useState(null);

  const navigate = useNavigate();

useEffect(()=>{
  fetch(`http://localhost:3000/stories/${id}`)
  .then((res)=> res.json())
  .then((data)=> setStories(data))
  .catch((error)=> console.log(error));

},[id]);
   

if(id > tot || id <= 0){
  navigate('/');
}

  return (
    <div>
      {stories ? <div className=' view-story d-flex justify-content-center align-items-center' >
        <Link to ={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i class="bi bi-arrow-left-circle-fill"></i></Link>
        <img className="vh-100" src={stories.postImage} alt="story" />
        <Link to ={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i class="bi bi-arrow-right-circle-fill"></i></Link>
      </div> : <div>Loading...</div>}
    </div>
  )
}

export default viewStory