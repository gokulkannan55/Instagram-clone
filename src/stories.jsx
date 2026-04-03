import { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
function Stories() {
  const [stories,setStoreis]=useState([]);
  const navigate=useNavigate();
  let tot=stories.length;
   useEffect(()=>{
    fetch("http://localhost:3000/stories")
    .then((res)=>res.json())
    .then((data)=>setStoreis(data))
    .catch((err)=>console.log(err));
   },[]);
    
  return (
    <div className="story d-flex ">
     
      {stories.length > 0
        ? stories.map((stories) => (
            <div key={stories.id} className="mx-2" onClick={()=>{navigate(`http://localhost:5173/story/${stories.id}/${tot}`)}}>
              <div className="gradient-border"> 
                <img src={stories.profilePic} alt ="dp" className="story-dp rounded-circle"/>
              </div>
              <p className="text-truncate" style={{width:"50px"}}>{stories.username}</p>
            </div>
          ))
        : "Loading..."}
      
    </div>
  )
}

export default Stories;