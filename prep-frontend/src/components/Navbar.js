import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import api, { AUTH_STATE_CHANGED_EVENT } from "../api/axiosConfig";

export default function Navbar(props) {
    const user=useSelector((store) => store.user);
    const dispatch=useDispatch();

    const navigate=useNavigate();

    const handleLogout=async()=>{
        await api.post("/auth/logout");
        dispatch(removeUser());
        window.dispatchEvent(new Event(AUTH_STATE_CHANGED_EVENT));
        navigate("/");
        
    }
    return (
        <div>
            {user && 
            <div className="flex justify-between bg-black text-white">
                <h6 className="text-xl font-bold">DevConnect, {user.name}</h6>

                <ul className="flex gap-6 mr-4">
                    <li className="hover:text-gray-300">Profile</li>
                    <li className="hover:text-gray-300">Home</li>
                    <li className="hover:text-gray-300" onClick={handleLogout}>Logout</li>
                </ul>
                
            </div>}
        </div>
        
    );
}
