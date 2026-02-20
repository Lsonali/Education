import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
const Update_page = () => {
    const navigate = useNavigate()
    const [form, setform] = useState({ teachername: '', email: '', password: '', age: '' ,sub:''})

    const {state}=useLocation()
    console.log(state);

    useEffect(()=>{
        setform(state)
    },[]);

    const handleSubmit = async(e) => {
        e.preventDefault()
       
        // localStorage.setItem("users",JSON.stringify(form));
        try{
        const result=await axios.put(`http://localhost:3000/teachers/${state.id}`,form);
        toast.success("Update successful")
        } catch (error) {
            console.log(error.message);
            toast.error("Internal server Error.please try again Later")
            
        }

        
        navigate(`/dashboard/profile/${state.id}`)
    }

    const handleChange=(e)=>{
        const {name,value}=e.target
        setform({...form,[name]:value})
    }
  return (<div className='w-full h-[89vh] flex items-center justify-center bg-slate-200 '>
            <div className='bg-white w-[30%] p-6 rounded-xl shadow'>
                <h1 className='text-2xl font-bold text-center pb-2 text-blue-800'>Create Account</h1>
                <form className='flex flex-col items-center' onSubmit={handleSubmit}>

                    <label className='self-start pb-2 font-semibold'>Teachername</label>
                    <input name="teachername" value={form.teachername} onChange={handleChange} type="text" placeholder='Enter your username' className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' />
                    <br />

                    <label className='self-start pb-2 font-semibold'>Email Address</label>
                    <input name="email" value={form.email} onChange={handleChange} type="email" placeholder='Enter your email' className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' />
                    <br />

                    <label className='self-start pb-2 font-semibold'>Password</label>
                    <input name="password" value={form.password} onChange={handleChange} type="password" placeholder='Enter your password' className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' /><br />

                    <label className='self-start pb-2 font-semibold'>Age</label>
                    <input name="age" value={form.age} onChange={handleChange} type="number" placeholder='Enter your age' className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' />
                    <br />
                    <label className='self-start pb-2 font-semibold'>Subject</label>
                    <input name="sub" value={form.sub} onChange={handleChange} type="text" placeholder='Enter your subject' className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' />
                    <br />

                    <button type="submit" className='w-full h-10  bg-yellow-500 text-white rounded-lg'>Update</button>

                    {/* <p className='text-slate-500 pt-5'>Already have an account?
                        <span onClick={() => navigate('/login')} className='text-blue-900 hover:underline pt-2 font-medium'>Login</span>
                    </p> */}
                </form>
            </div>
        </div>
    )
 }
export default Update_page