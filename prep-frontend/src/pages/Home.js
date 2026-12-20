import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import Post from '../components/Post';
import { DEV_CONNECT_ME,DEV_CONNECT_LATEST_POSTS } from '../utils/constants';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import Navbar from '../components/Navbar';

export default  function Home() {

const [user, setUser] = useState(null);
const [posts, setPosts] = useState([]);
const token=localStorage.getItem("token");

const dispatch=useDispatch();

const getUser=async()=>{
    const profile = await fetch(DEV_CONNECT_ME, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });
        const jsondata=await profile.json();
        console.log(jsondata.name);
        setUser(jsondata.name);
        dispatch(addUser(jsondata));
};


const getLatestPost=async()=>{
    const latestposts = await fetch(DEV_CONNECT_LATEST_POSTS+"?page=0&size=10", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                 "Content-Type": "application/json"
            }
        }
    );
        const jsondata=await latestposts.json();
        console.log(jsondata);
        setPosts(jsondata.content)
        
};


const loadData = async () => {
    await getUser();
    await getLatestPost();
};

useEffect(() => {
    loadData();
}, []);


    return (
      <div>
        <Navbar/>
       { posts.map((post,index)=><Post key={index} content={post.content} user_name={post.user.name}/>)}
        
      </div>  
    );
}




