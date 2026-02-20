import React, { useContext, useEffect } from 'react'
import Dashboard_iterator from "../../utils/Dashboard_iterator"
import { Outlet } from 'react-router-dom'
import { useNavigate,Link } from 'react-router-dom'
import { Authcontext } from '../../gobalcontext/GobalContex'
import axios from 'axios'

const Dashboard = () => {
  // const dashboard_list = ["profile", "Add_student", "All_students", "settings"]
  const navigate = useNavigate()

  const { current_user, setCurrent_user, setLoginstatus } = useContext(Authcontext)
  const token = JSON.parse(localStorage.getItem("authtoken"))
  console.log(token);

  const [, id] = token.split(".")
  console.log(id);
  const fetchCurrent_user = async () => {
    const { data } = await axios.get(`http://localhost:3000/teachers/${id}`)
    console.log(data);

    setCurrent_user(data)
  }
  useEffect(() => {
    fetchCurrent_user()
  }, [])
  console.log(current_user);

  const handleLogout = () => {
    localStorage.removeItem("authtoken");
    setLoginstatus(false)
    navigate("/home");
  };
  return (
    <div className='w-screen h-[89vh] flex items-center justify-between bg-indigo-300 '>
      <div className='w-[20%] h-full bg-blue-800 rounded-lg '>

        <h1 className='text-start tex font-bold text-yellow-500 text-xl pt-10 pl-5'>EduSphere</h1>
        <span className='text-start tex font-light text-white text-md pt-10 pl-5'>student Dashboard</span>

        <div className='w-full h-[30%]  flex flex-col space-y-4 pt-10'>
          <Link to={`/dashboard/profile/${id}`} className="cursor-pointer hover:bg-yellow-500 hover:text-black text-white px-3 py-2 rounded-md transition-all duration-200">Profile</Link>
          <Link to={`/dashboard/all_students`} className="cursor-pointer hover:bg-yellow-500 hover:text-black text-white px-3 py-2 rounded-md transition-all duration-200">All-Students</Link>
          <Link to={`/dashboard/Add_Student`} className="cursor-pointer hover:bg-yellow-500 hover:text-black text-white px-3 py-2 rounded-md transition-all duration-200">Add-student</Link>
          <Link to={`/dashboard/settings`} className="cursor-pointer hover:bg-yellow-500 hover:text-black text-white px-3 py-2 rounded-md transition-all duration-200">Settings</Link>
        </div>

        <div className='flex items-center justify-center pt-[70%]'>
          <button onClick={handleLogout} className='bg-yellow-500 w-[85%] font-semibold text-md h-9 rounded-lg '>Logout</button>
        </div>

      </div>
      <div className='w-[77%] h-[90%] bg-[#f5f7fa] mr-[1%] rounded-xl flex items-center justify-center'>
        {/* <h1 className=''>Welcome to your student management dashboard.</h1> */}
        <Outlet />
      </div>

    </div>
  )
}

export default Dashboard