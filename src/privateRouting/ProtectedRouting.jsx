import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRouting = ({children}) => {
    const token=JSON.parse(localStorage.getItem("authtoken"))

  return token? children : <Navigate to="/login"/>
}

export default ProtectedRouting 