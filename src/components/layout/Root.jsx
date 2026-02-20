
import { ToastContainer } from 'react-toastify'
import Navbar from '../navbar/Navbar'
import { Outlet } from 'react-router-dom'

const Root = () => {
  return (
    <div className='w-screen h-screen bg-slate-300'>
        <Navbar/>
       <div>
         <Outlet/>
       </div>
       <ToastContainer/>
    </div>

  )
}

export default Root