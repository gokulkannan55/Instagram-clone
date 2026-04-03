import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Profile() {
  const [profile, setProfile] = useState(null);
  const [followers,setFollowers]= useState([]);
  const [unfollowed,setUnfollowed] =useState(0);
  useEffect(() => {
      axios.get('http://localhost:3000/profile')
      .then((data) => setProfile(data.data))
      .catch(err => console.log(err));
      
      axios.get('http://localhost:3000/followers')
      .then((data) => setFollowers(data.data))
      .catch(err => console.log(err));
  }, [unfollowed]);

  function handleOnChange(e) {
    setProfile(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

  const handleupdate = async ()=>{
    axios.put('http://localhost:3000/profile',profile)
    .then((res)=> alert("Profile Updated Successfully"))
    .catch((err)=> console.log(err));
  }

  const handledelete = async(id)=>{
    axios.delete(`http://localhost:3000/followers/${id}`)
      .then(alert("unfollowed"))
      .then(setUnfollowed(!unfollowed))
      .catch((err)=>{
        console.log(err);
      })
  }

  return (
    <div>
      {profile ? (
        <div>
          <img
            className="numbers rounded-circle"
            src={profile.profilePic}
            alt="profile"
            width="120"
          />

          <h3>{profile.username}</h3>
          <p>{profile.bio}</p>

          <input
            type="text"
            value={profile.username}
            name="username"
            className="form-control my-4"
            onChange={handleOnChange}
          />

          <input
            type="text"
            value={profile.profilePic}
            name="profilePic"
            className="form-control my-4"
            onChange={handleOnChange}
          />

          <button className="btn btn-primary my-4" onClick={handleupdate}>Update</button>
        </div>
      ) : (
        <div>Loading...</div>
      )}

      {followers.length >0 ?(
         followers.map(follower =>(
          <div key={follower.id} className="d-flex my-2">
            {follower.username}
            <button className="btn btn-secondary ms-auto" onClick={()=>{handledelete(follower.id)}}>unfollow</button>
          </div>
         ))
      ):(
        <div>Loadingfollowers</div>
      )}
    </div>
    
  );
}

export default Profile;
