import React from 'react'
import { useContext} from "react"
import logoimg from "../../assets/logoimg.png"
import { Link } from 'react-router-dom'
import ListIterator from '../../utils/Listiterator'
import { Authcontext } from '../../gobalcontext/GobalContex'

const Navbar = () => {
  const nav_list = ["Home", "About", "Contact", "Reference"];
  const {loginstatus,current_user}=useContext(Authcontext);
  // console.log(current_user);
  console.log(loginstatus);
  
  return (
    <nav className='w-full h-[78px] bg-[#f5f7fa] flex justify-between shadow shadow-black-200'>
      <div className='w-[25%] h-full flex items-center pl-6 gap-2 '>
        <img src={logoimg} alt="" className='w-[20%] h-[75%] ' />
        <h2 className='text-center text-blue-900 font-bold text-2xl '><Link to={"/"}>EduSphere</Link></h2>
      </div>

      <div className='w-[35%] h-full flex items-center justify-around'>
        <ul className='flex text-lg items-center gap-10 font-semibold'>
          <ListIterator list={nav_list} />
        </ul>

        <div className='w-[20%] h-full text-white flex items-center justify-center'>
          
           {
            loginstatus?<span className='bg-blue-800 w-10 h-10 font-bold text-white rounded-full shadow-lg capitalize flex justify-center items-center text-xl'>
              {current_user?.teachername?.slice(0,1)}
            </span>:(
              <Link to="/login" className='px-6 py-2 rounded-lg bg-blue-800 text-white hover:bg-yellow-500' >Login</Link>
            )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar