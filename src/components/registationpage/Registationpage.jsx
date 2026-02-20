import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Registationpage = () => {
    const navigate = useNavigate()
    const [form, setform] = useState({ teachername: '', email: '', password: '', age: '' })


    const handleSubmit = async(e) => {
        e.preventDefault()
       
        // localStorage.setItem("users",JSON.stringify(form));
        try{
        const result=await axios.post("http://localhost:3000/teachers",form);
        toast.success("Register successful")
        } catch (error) {
            console.log(error.message);
            toast.error("Internal server Error.please try again Later")
            
        }

        
        navigate('/login')
    }

    const handleChange=(e)=>{
        const {name,value}=e.target
        setform({...form,[name]:value})
    }
    

    return (
        <div className='w-full h-[89vh] flex items-center justify-center bg-slate-200 '>
            <div className='bg-white w-[30%] p-6 rounded-xl shadow'>
                <h1 className='text-2xl font-bold text-center pb-2 text-blue-800'>Create Account</h1>
                <form className='flex flex-col items-center' onSubmit={handleSubmit}>

                    <label className='self-start pb-2 font-semibold'>Teachername</label>
                    <input name="teachername"  onChange={handleChange} type="text" placeholder='Enter your username' className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' />
                    <br />

                    <label className='self-start pb-2 font-semibold'>Email Address</label>
                    <input name="email" onChange={handleChange} type="email" placeholder='Enter your email' className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' />
                    <br />

                    <label className='self-start pb-2 font-semibold'>Password</label>
                    <input name="password" onChange={handleChange} type="password" placeholder='Enter your password' className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' /><br />

                    <label className='self-start pb-2 font-semibold'>Age</label>
                    <input name="age" onChange={handleChange} type="number" placeholder='Enter your age' className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' />
                    <br />

                    <button type="submit" className='w-full h-10  bg-yellow-500 text-white rounded-lg'>Register</button>

                    <p className='text-slate-500 pt-5'>Already have an account?
                        <span onClick={() => navigate('/login')} className='text-blue-900 hover:underline pt-2 font-medium'>Login</span>
                    </p>
                </form>
            </div>
        </div>
    )
 }

export default Registationpage



// * send the data to backend
// const result=await axios.post("http://localhost:300/teachers",formData)
// clg(result)