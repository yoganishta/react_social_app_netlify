import React from 'react'
import { Link, useParams } from 'react-router-dom'

const Post = ({post}) => {
    /* const {id}=useParams() */
  return (
   /*  <div>Post {id}</div> */
   <article className='post'>
    <Link to={`post/${post.id}`}><h2>{post.title}</h2>
    <p className='postDate'>{post.datetime}</p>
    </Link>
    <p className='postBody'>{
    (post.body).length <=25 ? post.body :`${(post.body).slice(0,25)}...`}</p>
   </article>
  )
}

export default Post