import React, { createContext, useEffect, useState } from 'react'

export const Authcontext = createContext()
const GobalContex = ({ children }) => {
    const [loginstatus, setLoginstatus] = useState(false)
    const [current_user, setCurrent_user] = useState(null);

    const token = JSON.parse(localStorage.getItem("authtoken"))
    // console.log(token);
    console.log(loginstatus);
    
    
    useEffect(() => {
        if (!token) {
            setLoginstatus(false)
        }
        else {
            setLoginstatus(true)
        }
    }, [])
    return (
        <Authcontext.Provider value={{loginstatus, setLoginstatus,current_user, setCurrent_user}}>
            {children}
        </Authcontext.Provider>
    )
}

export default GobalContex