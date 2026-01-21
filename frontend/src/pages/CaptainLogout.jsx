import React, {useEffect, useRef} from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function CaptainLogout() {
    const navigate = useNavigate()
    //const token = localStorage.getItem('token')
    //console.log(token)
    const calledOnce = useRef(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (calledOnce.current) return; // prevent duplicate calls
        calledOnce.current = true;
        if (!token) {
            navigate('/login');
            return;
        }
    
        const logout = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/captain/logout`,  {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
    
                if (response.status === 200) {
                    localStorage.removeItem('token');
                    navigate('/captain-login');
                }
            } catch (error) {
                console.error('Logout error:', error);
                // Remove token and redirect anyway
                // localStorage.removeItem('token');
                // navigate('/login');
            }
        };
    
        logout();
    }, [navigate]);
    
 

    return (
        
        <div>
            <h1>You have been logged out</h1>
            <p>Thank you for using our service!</p>
        </div>
    )
}

export default CaptainLogout
