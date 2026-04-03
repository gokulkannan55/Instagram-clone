import React, { useEffect, useState } from "react";

function Post() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/posts") 
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className='align d-flex justify-content-center align-items-center flex-column'>
      {posts.length > 0 ? (
        posts.map((post) => (
          <div className='my-3' key={post.id}>
          <div className=" postUname d-flex gap-1 m-2"  >
             <img className=" dp rounded-circle" src={post.profilePic}/>
             <h6>{post.username}</h6>
            <div className="ms-auto"><i class="bi bi-three-dots"></i></div>
            </div>
            <img className="postcss" src={post.postImage} alt="post" />
            <div>
                <i className="bi bi-heart"></i>
                <i className="bi bi-chat"></i>
                <i className="bi bi-send"></i>
               

            </div>
            <div>
                <b>{post.likes} Likes</b>
            </div>
            <div><p>{post.caption}</p>
             <p>{post.createdAt}</p></div>


          </div>
        ))
      )   
             : (
        <div>Loading...</div>
      )}
    </div>
  );
}

export default Post;
