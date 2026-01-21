import React from 'react'
import { Link } from 'react-router-dom'

function Start() {
    return (
        <div>
            <div className='w-full bg-cover bg-[url(https://images.unsplash.com/photo-1617479582427-e67ee0e3c0cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjB8fHRyYWZmaWMlMjBsaWdodHxlbnwwfHwwfHx8MA%3D%3D)] pt-8 flex flex-col justify-between h-screen bg-red-500'>
                <img className='w-20 ml-6 font-bold' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />
                <div className='bg-white px-4 pb-8 py-7'>
                    <h2 className='text-3xl font-bold'>Get started with UBER</h2>
                    <Link to={"/login"} className=' flex item-center justify-center w-full text-white bg-black py-3 rounded mt-5'>continue</Link>
                </div>
            </div>
        </div>
    )
}

export default Start
