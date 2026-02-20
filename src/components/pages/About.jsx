import React from 'react'

const About = () => {
  return (
    <div className='w-screen h-[89vh] bg-indigo-100 flex flex-col items-center pt-[4%]'>
      <div className='w-[60%] h-[35%]'>
        <h1 className='text-center text-4xl font-bold text-blue-800'>About <span className='text-yellow-500'>EduSphere</span></h1>
        <p className='text-center text-lg pt-3 tracking-wide'>EduSphere is a modern learning platform built to empower students and education. Our goal is <br />to make education accessible ,engaging,and effective for everuone. We believe that learning <br />should be a journey of curiosity,creativity, and growth.</p>
      </div>
      <div className='w-[70%] h-[40%] flex items-center justify-center gap-10'>
        <div className='w-[30%] h-[80%] bg-blue-800 rounded-lg flex items-end'>
          <div className='w-full h-[97%] bg-white rounded-lg'>
              <h1 className='text-center text-xl font-semibold text-blue-900 pt-4'>Our Mission</h1>
              <p className='text-center text-md font-normal pt-3'>To provide learners with resources and giudance that inspire lifelong learning.</p>
          </div>
        </div>
        <div className='w-[30%] h-[80%] bg-yellow-400 rounded-lg flex items-end'>
           <div className='w-full h-[97%] bg-white rounded-lg'>
              <h1 className='text-center text-xl font-semibold text-blue-900 pt-4'>Our Vision</h1>
              <p className='text-center text-md font-normal pt-3'>To bridge the gap between <br /> technology and education,creating <br /> impactful learning experiences.</p>
          </div>
        </div>
        <div className='w-[30%] h-[80%] bg-blue-800 rounded-lg flex items-end'>
           <div className='w-full h-[97%] bg-white rounded-lg'>
              <h1 className='text-center text-xl font-semibold text-blue-900 pt-4'>Our Values</h1>
              <p className='text-center text-md font-normal pt-3'>Innovation,inclusivity, and integtity in <br />every learning opportunity we create.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About