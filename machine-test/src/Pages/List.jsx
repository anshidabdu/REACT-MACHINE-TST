import React from 'react'
import { useState, useEffect } from 'react';
import './List.css'
import { Link } from "react-router-dom";


function List() {
    const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => {
        setPosts(data); 
      })
      .catch((err) => console.error(err));
  }, []);  
   
  return (
   <div className="list">
    <h2>List Page</h2>
    <table>
       <thead>
         <tr>
            <th>id</th>
            <th>Title</th>
         </tr>
       </thead>

       <tbody>
         {posts.map((post) => (
            <tr key={post.id}>
              <td >
                <Link className='id' to={`/detail/${post.id}`}>{post.id}</Link>
              </td>
              <td >
                <Link className='title' to={`/detail/${post.title}`}>{post.title}</Link>
              </td>
            </tr>
          ))}
       </tbody>
    </table>
   </div>
  )
}

export default List