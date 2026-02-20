import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { generateToken } from '../auth/auth'
import { toast } from 'react-toastify'
import axios from 'axios'
import { Authcontext } from '../../gobalcontext/GobalContex'

const Login = () => {
  const [form, setform] = useState({ email: '', password: '' })
  const [error, setError] = useState("")
  const [users, setUsers] = useState([])
  const { setLoginstatus, setCurrent_user } = useContext(Authcontext)
  const navigate = useNavigate()

 const fetchAlluser = async () => {
      const { data } = await axios.get("http://localhost:3000/teachers")
      setUsers(data)
    }
  useEffect(() => {
    fetchAlluser()
  }, [])
  console.log(users);
  

  const handleChange = (e) => {
    const { name, value } = e.target
    setform({ ...form, [name]: value })
  }

  const handleForm = (e) => {
    e.preventDefault()
    if (form.email === "" || form.password === "") {
      setError("❌Set fields are empty")
      return
    }

    const user_details = users.filter((ele) => ele.email === form.email)
    console.log(user_details[0]);
    
    if (!user_details) {
      setError("User not found. Please register first!")
      return
    }

    if (user_details[0].password !== form.password) {
      setError("Incorrect password!")
      return
    }
    toast.success("Login Successful")
    setLoginstatus(true)
    // setCurrent_user(user_details[0])
    localStorage.setItem("authtoken", JSON.stringify(generateToken(user_details[0])))
    localStorage.setItem("current_user", JSON.stringify(user_details[0]))

    setform({ email: "", password: "" })
    navigate("/dashboard")
  }

  return (
    <div className='bg-slate-100 w-full h-[89vh] flex items-center justify-center'>
      <div className='bg-white w-[30%] p-6 rounded-xl shadow-lg'>
        <h1 className='text-2xl font-bold text-center pb-2 text-blue-800'>Welcome back 👋</h1>

        <form className='flex flex-col items-center' onSubmit={handleForm}>

          <label className='self-start pb-2 font-semibold'>Email Address</label>
          <input name="email" type="email" placeholder='Enter your email' value={form.email} onChange={handleChange} className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' />
          <br />
          <label className='self-start pb-2 font-semibold'>Password</label>
          <input name="password" type="password" placeholder='Enter your password' value={form.password} onChange={handleChange} className='px-3 py-2 border border-gray-400 w-full pb-3 rounded-lg' /><br />
          <p >{error}</p>
          <button className='w-full h-10  bg-yellow-500 text-white rounded-lg font-bold font-sans'>Login</button>

          <p className='text-slate-500 pt-5'>Don't have an account?
            <span onClick={() => navigate("/registationpage")} className='text-blue-900 hover:underline pt-2 font-medium'>sign up</span>
          </p>
        </form>

      </div>
    </div>
  )
}

export default Login




// const saveUser = JSON.parse(localStorage.getItem("users"))
// if (!saveUser) {
//   alert("No user found please register first")
//   navigate("/registationpage")
//   return
// }
// if (form.email === saveUser.email && form.password === saveUser.password) {
//   setError("Login Successful✅")
//   console.log("Logged in as:", saveUser.username);

//   const token = generateToken(saveUser)
//   console.log(token);
//   localStorage.setItem("authtoken", JSON.stringify(token))

//   localStorage.setItem("isLoggedin", true)
//   setformdata({email:"",password:""})



//   navigate("/dashboard")
// } else {
// setError(true)
//   setError("❎ invalid username or password")
// }
