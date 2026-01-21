import React from 'react'
import { createContext, useState } from 'react'


export const captainDataContext = createContext()

function CaptainContext({children}) {
    
    const [captain, setCaptain] = useState(null);    
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const updateCaptainData = (data) => {
        setCaptain(data);
    };

    const value = {
        captain,
        setCaptain,
        isLoading,
        setIsLoading,
        error,
        setError,
        updateCaptainData
    }
    return (
        
        <captainDataContext.Provider value={value}>
            {children}
        </captainDataContext.Provider>
    )
}

export default CaptainContext

