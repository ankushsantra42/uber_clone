import React,{useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { captainDataContext } from '../context/captainContext'
import axios from 'axios'

function CaptainProtected({children}) {
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { captain, setCaptain } = useContext(captainDataContext)
    const [isLoading, setIsLoading] = useState(true)
    
    useEffect(() => {
        if (!token) {
            navigate('/captain-login')
        }

        axios.get(`${import.meta.env.VITE_BASE_URL}/captain/profile`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then(response => {

            setCaptain(response.data.captain)
            setIsLoading(false)
        }).catch(error => {
    
            console.error('Error verifying captain:', error)
            //setIsLoading(false)
            localStorage.removeItem('token')
            navigate('/captain-login')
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

export default CaptainProtected
