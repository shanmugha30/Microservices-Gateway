import { useRef } from "react";
import { DEV_CONNECT_CREATE_POST } from "../utils/constants";



export default function PROFILE(props) {

    const content=useRef(null);
    const createPost=async(event)=>{
        event.preventDefault();
        const token=localStorage.getItem("token");
        const data=await fetch(DEV_CONNECT_CREATE_POST,{
            method:"POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                 "Content-Type": "application/json"
            },
            body:JSON.stringify({
                content:content.current.value
            })

        });

        if(!data.ok){
            throw new Error(`Failed to create post: ${data.status}`);
        }
    };

    return (
        <div>
            <form onSubmit={createPost}>
                <label htmlFor="post-content">What's on your mind?</label>
                <input id="post-content" type="text" ref={content} className='w-full p-2 my-4 bg-gray-600'/>
                <button type="submit">Create post</button>
            </form>
        </div>
    );
}
