import { useEffect, useState } from 'react'
import Post from '../components/Post';
import { DEV_CONNECT_ME,DEV_CONNECT_LATEST_POSTS } from '../utils/constants';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import Navbar from '../components/Navbar';
import api from '../api/axiosConfig';

export default  function Home() {

const [user, setUser] = useState(null);
const [posts, setPosts] = useState([]);

const dispatch=useDispatch();

const getUser=async()=>{
        const { data: jsondata } = await api.get(DEV_CONNECT_ME);
        console.log(jsondata.name);
        setUser(jsondata.name);
        dispatch(addUser(jsondata));
};


const getLatestPost=async()=>{
        const { data: jsondata } = await api.get(DEV_CONNECT_LATEST_POSTS, {
            params: { page: 0, size: 10 }
        });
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




