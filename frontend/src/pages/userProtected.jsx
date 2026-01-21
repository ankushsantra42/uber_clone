import React, { useContext, useEffect, useState } from 'react'
import { userDataContext } from '../context/UserContext.jsx'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function UserProtected({children}) {
    const token = localStorage.getItem('token')

    const navigate = useNavigate();
    const { user, setUser } = useContext(userDataContext)
    const [isLoading, setIsLoading] = useState(true)
    
    useEffect(() => {
        if (!token) {
            navigate('/login')
        }
        axios.get(`${import.meta.env.VITE_BASE_URL}/user/profile`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then(response => {

            setUser(response.data.user)
            setIsLoading(false)
        }).catch(error => {

            console.error('Error verifying user:', error)
            //setIsLoading(false)
            localStorage.removeItem('token')
            navigate('/login')
        })
    }, [token])

    if(isLoading) {
        return <div className='flex justify-center items-center h-screen'>Loading...</div>
    }

    return (
        <>
            {children}
        </>
    )
}

export default UserProtected
