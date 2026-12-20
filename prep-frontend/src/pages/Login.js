import { useRef, useState } from "react";
import {DEV_CONNECT_LOGIN,DEV_CONNECT_ME} from  "../utils/constants";
import { useNavigate } from "react-router-dom";

export default function Login(props) {


    const navigate=useNavigate();
    const email = useRef(null);
    const password = useRef(null);

    const validateUser=async()=>{

        const data=await fetch(DEV_CONNECT_LOGIN,{
            method:"POST",
            headers:{
                 "Content-Type": "application/json"
            },
            body:JSON.stringify({
                email:email.current.value,
                password:password.current.value
            })
        });

        if(!data.ok){
            console.log(data.status);
            return ;
        }
        const token=await data.text();//jwt token
        console.log(token);
        localStorage.setItem("token",token);
        navigate("/home");

    }


    return (
        <div >

        <form  onSubmit={(e) => e.preventDefault()}
        className="w-3/12 absolute p-12 bg-black my-36 mx-auto left-10 right-10 opacity-90 font-bold text-white">
            <h4 className='text-2xl p-2'>DevConnect</h4>
            <input type="email" placeholder="email" ref={email}  className='w-full p-2 my-4 bg-gray-600'/>
            <input type="password" placeholder="password" ref={password}  className='w-full p-2 my-4 bg-gray-600'/>

            <button onClick={validateUser} type="submit" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
> Login  </button>
        </form>
        
        </div>
        
    );
}



