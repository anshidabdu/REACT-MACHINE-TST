import React, { useEffect, useState } from "react";
import './Detail.css'
import { useParams } from "react-router-dom";

function Detail() {
  const { id , title} = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then((res) => res.json())
      .then((data) => setPost(data))
      .catch((err) => console.error(err));
  }, []);

  if (!post) return <p>Loading...</p>;

  const listPage = () => {
    window.location.href = '/list';
  }

  return (
    <div>
     <div className="detail">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
     </div>

     <button className="listbtn" onClick={listPage}>LIST PAGE</button>
    </div>

    
  );
}

export default Detail;
