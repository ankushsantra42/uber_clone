import React from 'react'
import {useState} from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import {captainDataContext} from '../context/captainContext'
import { useContext } from 'react'
import axios from 'axios'

function CaptainLogin() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const {captain, setCaptain} = useContext(captainDataContext)
    const navigate = useNavigate()

        const submitHandler = async (e) => {
        e.preventDefault()  
        if (!email || !password) {
            alert('Please fill in all fields')
            return
        }
        const captainData = {
            email: email,
            password: password
        }
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/login`, captainData)
        if (response.status === 200) {
            setCaptain(response.data.captain)
            localStorage.setItem('token', response.data.token)
            navigate("/captain-home")
        }
        //console.log('Captain Data:', captainData)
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
                    value={email} onChange={(e) => setEmail(e.target.value)} 
                    className='bg-gray-200 border p-1.5 rounded w-full mb-3' required type="email" placeholder="email@gmail.com" />

                    <h3 
                    className='text-xl mb-2 font-medium'>Enter your Password</h3>
                    <input 
                    value={password} onChange={(e) => setPassword(e.target.value)}
                    className='bg-gray-200 border p-1.5 rounded w-full mb-3' required type="password" placeholder="Password" />

                    <button className='text-xl mt-7 border p-1.5 rounded bg-black text-white font-medium' type="submit">Login</button>

                    <p 
                    className='text-sm mt-3'>Don't have an account? <Link to={"/captain-signup"} className='text-blue-500 cursor-pointer'>Sign up as a captain</Link></p>
                </form>
            </div>
            <div className='flex flex-col'>
                <Link to={"/login"}  
                className='text-xl flex item-center justify-center mt-7 pb-3 border p-1.5 rounded bg-black text-white font-medium'>sign in as User</Link>
            </div>
            
        </div>
    )
}

export default CaptainLogin
