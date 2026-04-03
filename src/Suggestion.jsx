import axios from 'axios';
import React, { useState, useEffect } from 'react';

function Suggestion() {

  const [profile, setProfile] = useState(null);
  const [suggestion, setSuggestion] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/profile")
      .then(res => res.json())
      .then(data => setProfile(data))
      .catch(err => console.log(err));

    fetch("http://localhost:3000/suggestions")
      .then(res => res.json())
      .then(data => setSuggestion(data))
      .catch(err => console.log(err));
  }, []);

  const handlefollow = async(id,username) => {
    axios.post('http://localhost:3000/followers',{"id":id,"username":username})
    .then(alert('followed'))
    .catch((err)=>{console.log(err)})
}
  return (
    <div>

      {/* PROFILE */}
      {profile ? (
        <div className="suggestion">
          <div className="postUname d-flex gap-1 m-2">
            <img className="dp rounded-circle" src={profile.profilePic} />
            <h6>{profile.username}</h6>
            <p className="switch ms-auto">Switch</p>
          </div>
        </div>
      ) : (
        <div>Loading profile...</div>
      )}

      {/* HEADER */}
      <div className="d-flex">
        <p className="m-1">Suggested for you</p>
        <b className="ms-auto">See All</b>
      </div>

      {/* SUGGESTIONS LIST */}
      {suggestion.length > 0 ? (
        <div>
          {suggestion.map((sug) => (
            <div className="my-3" key={sug.id}>
              <div className="postUname d-flex gap-1 m-2">
                <img className="dp rounded-circle" src={sug.profilePic} />
                <h6>{sug.username}</h6>
                <a className="ms-auto text-primary" onClick={()=>{handlefollow(sug.id,sug.username)}}>Follow</a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>Loading suggestions...</p>
      )}

    </div>
  );
}

export default Suggestion;
