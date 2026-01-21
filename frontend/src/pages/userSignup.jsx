import React, {useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useContext } from 'react'
import  {userDataContext} from '../context/UserContext'

function UserSignup() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    
    const navigate = useNavigate()

    const {user, setUser} = useContext(userDataContext)

    const submitHandler = async (e) => {
        e.preventDefault()  
        if (!email || !password || !firstName || !lastName) {
            alert('Please fill in all fields')
            return
        }
        const userData = {
            fullName:{
                firstName:firstName,
                lastName:lastName
            },
            email: email,
            password: password
        }
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/user/register`, userData)
        if (response.status === 201) {
            setUser(response.data.user)
            localStorage.setItem('token', response.data.token)
            navigate("/Home")
        }
        console.log('User Data:', userData)
        setEmail('')
        setPassword('')
        setFirstName('')
        setLastName('')
    }

    return (
        
        <div className='p-8'>
            <div>
                <img className='w-20 ml-1 mb-5' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />

                <form className='flex flex-col' onSubmit={(e) => { submitHandler(e) }}>
                    <h3 className='text-base mb-2 font-medium'>Enter your Name</h3>
                        <div className='flex gap-2'>
                            <input 
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className='bg-gray-200 border w-1/2 p-1.5 rounded  mb-3 placeholder: text-sm' required type="text" placeholder="First Name" />

                            <input
                            value={lastName} 
                            onChange={(e) => setLastName(e.target.value)}
                            className='bg-gray-200 border w-1/2 p-1.5 rounded  mb-3 placeholder: text-sm' required type="text" placeholder="Last Name" />
                        </div>

                    <h3 className='text-base mb-2 font-medium'>Enter your Email</h3>
                    <input
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        className='bg-gray-200 border p-1.5 rounded w-full mb-3 placeholder: text-sm' required type="email" placeholder="email@gmail.com" />

                    <h3 className='text-base mb-2 font-medium'>Enter your Password</h3>
                    <input
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)}
                        className='bg-gray-200 border p-1.5 rounded w-full mb-3 placeholder: text-sm' required type="password" placeholder="Password" />

                    <button className='text-base mt-5 border p-1.5 rounded bg-black text-white font-medium' type="submit">Signup</button>

                    <p
                        className='text-sm mt-3'>already have an account? <Link to={"/login"} className='text-blue-500 cursor-pointer'>login here</Link></p>
                </form>
            </div>
            <div className='flex flex-col'>
                <Link to={"/captain-login"}
                    className='text-base flex item-center justify-center mt-5  border p-1.5 rounded bg-black text-white font-medium'>sign in as captain</Link>
            </div>
        </div>
        
    )
}

export default UserSignup
