import React from 'react'
import programmer from "../../assets/programmer.gif"
const Home = () => {
  return (
    <div className='w-screen h-[89vh] bg-indigo-100 flex '>
        <div className='w-[50%] h-full flex flex-col items-center justify-center'>
            <h1 className='self-start pl-7 text-4xl font-bold text-blue-800'>Welcome to <span className='text-yellow-500'>EduSphare</span></h1>
            <p className='self-start pl-7 text-lg font-sans tracking-wide pt-4'>Empowering learners through knowledge,curiosity,and innvovation.Explore,Learn,
            <br />and Grow with our digital learning platform.</p>
            <br />
            <button className='w-[15%] h-12 self-start  bg-blue-800 flex items-center justify-center text-white hover:bg-yellow-500 hover:text-black ml-6 rounded-3xl'>Get Started</button>
        </div>
        <div className='w-[50%] h-full flex items-center justify-center'>
            <img src={programmer} className='w-[80%] h-[80%] rounded-lg'/> 
        </div>

    </div>
  )
}

export default Home