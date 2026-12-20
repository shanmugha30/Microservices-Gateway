import React from 'react'

export default function Post({user_name,content}) {
    return (
        <div className='w-1/3 mx-auto my-4 p-4 flex flex-col border shadow-md border-gray-200 rounded-xl hover:bg-gray-200'>
            <div className="mb-3">
                <h6 className="text-lg font-bold text-gray-800">{user_name}</h6>
            </div>
            <p className="text-gray-700 mb-4">{content}</p>
            <div >
                <button className='p-4 px-16 rounded-lg bg-white text-black text-xs font-bold hover:bg-opacity-80'> 👍 Like</button>
                <button className='m-2 p-4 px-16 rounded-lg bg-white text-black text-xs font-bold hover:bg-opacity-80'>💬 Comment</button>
            </div>
        </div>
    );
}

