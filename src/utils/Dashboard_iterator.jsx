import React from 'react'
import { Link } from 'react-router-dom'

const Dashboard_iterator = ({list}) => {
  return (
    <>
    {
        list.map((ele,index)=>{
            return(
                <li key={index}>
                    <Link to={`/dashboard/${ele}`} className="cursor-pointer hover:bg-yellow-500 hover:text-black px-3 py-2 rounded-md transition-all duration-200">{ele}</Link>
                </li>
            )
        })
    }
    </>
  )
}

export default Dashboard_iterator