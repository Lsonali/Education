import React, { useEffect, useState } from 'react'
import { Authcontext } from '../../gobalcontext/GobalContex'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { useContext } from 'react'
import { toast } from 'react-toastify'

const Profile = () => {
  const [current_user, setCurrent_user] = useState({})
  const { current_id } = useParams()
  const {setLoginStatus}=useContext(Authcontext)
  const Navigate=useNavigate()
  console.log(current_id);
  const fetchUser = async () => {
    const { data } = await axios.get(`http://localhost:3000/teachers/${current_id}`)
    console.log(data);
    setCurrent_user(data)
  }

  useEffect(() => {
    fetchUser()
  }, [])
  const handleDelete= async ()=>{
    try{
      const {data}=await axios.delete(`http://localhost:3000/teachers/${current_id}`)
      console.log(data);
      localStorage.removeItem("authtoken")
      setLoginStatus(false)
      Navigate("/home")
      toast("Deleted Successfully")
    } catch(error){
      // toast.error("Unable to delete. please try later")
    }
  }
  return (
    <div className="flex items-center justify-center w-full h-[90vh]">
      <div className="w-[40%] h-[45%] bg-gray-200 rounded-lg flex items-center flex-col gap-4 justify-center shadow-lg">
        <h2 className="bg-blue-600 text-white font-bold rounded-full w-10 h-10 flex justify-center items-center text-xl capitalize ">{current_user?.teachername?.slice(0, 1)}</h2>
        <p><strong>Teacher name:</strong> {current_user.teachername}</p>
        <p><strong>Email:</strong> {current_user.email}</p>
        <p><strong>Age:</strong> {current_user.age}</p>
        <p><strong>Sub:</strong> {current_user.sub}</p>
        <div className='flex gap-4'>
          <button className='px-10 py-3 bg-blue-600 rounded-md text-white hover:bg-green-500'>
            <Link to={`/update_profile/${current_user.teachername}`} state={current_user}>
            Edit Profile</Link>
          </button>
          <Link className='px-10 py-3 bg-slate-300 hover:bg-red-300 rounded-md' to='/home' onClick={handleDelete}>Delete Profile</Link>
        </div>
      </div>
    </div>

  )
}

export default Profile