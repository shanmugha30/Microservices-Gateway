import { useRef } from "react";
import { DEV_CONNECT_CREATE_POST } from "../utils/constants";
import api from "../api/axiosConfig";

export default function PROFILE(props) {

    const content=useRef(null);
    const createPost=async(event)=>{
        event.preventDefault();
        await api.post(DEV_CONNECT_CREATE_POST, {
            content: content.current.value
        });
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
