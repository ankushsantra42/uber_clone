import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { userDataContext } from '../context/UserContext'
import axios from 'axios'

function UserLogin() {
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = useState('')
    
    const navigate = useNavigate()
    const { user, setUser } = useContext(userDataContext)

    const submitHandler = async (e) => {
        e.preventDefault()  
        if (!email || !password) {
            alert('Please fill in all fields')
            return
        }
         const userData ={
            email: email,
            password: password
        }
        //console.log('User Data:', userData)
        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/user/login`, userData) 
             if (response.status === 200) {   
            setUser(response.data.user)
            localStorage.setItem('token', response.data.token)
            navigate('/Home')
             }
        } catch (error) {
            console.error('Login error:', error)
            alert('Login failed. Please try again.')
        }
        setEmail('')
        setPassword('')
        
    }
    return (

        <div className='p-8'>
            <div>
                <img className='w-20 ml-1 mb-5' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />

                <form className='flex flex-col' onSubmit={(e) => {submitHandler(e)}}>

                    <h3 className='text-xl mb-2 font-medium'>Enter your Email</h3>
                    <input 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    className='bg-gray-200 border p-1.5 rounded w-full mb-3' required type="email" placeholder="email@gmail.com" />

                    <h3 
                    className='text-xl mb-2 font-medium'>Enter your Password</h3>
                    <input 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                    className='bg-gray-200 border p-1.5 rounded w-full mb-3' required type="password" placeholder="Password" />

                    <button className='text-xl mt-5 border p-1.5 rounded bg-black text-white font-medium' type="submit">Login</button>

                    <p 
                    className='text-sm mt-3'>Don't have an account? <Link to={"/signup"} className='text-blue-500 cursor-pointer'>Sign up</Link></p>
                </form>
            </div>
            <div className='flex flex-col'>
                <Link to={"/captain-login"}  
                className='text-xl flex item-center justify-center mt-7 pb-3 border p-1.5 rounded bg-black text-white font-medium'>sign in as captain</Link>
            </div>
        </div>
    )
}

export default UserLogin
