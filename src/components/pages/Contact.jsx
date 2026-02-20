import React from 'react'

const Contact = () => {
  return (
    <div className='w-screen h-[89vh] bg-indigo-100 flex flex-col items-center '>
      <div className='w-[60%] h-[25%] pt-3'>
        <h1 className='text-center text-4xl font-bold text-blue-800'>Get in <span className='text-yellow-500'>Touch</span></h1>
        <p className='text-center text-lg pt-3 tracking-wide'>Have questions of feedback? we'd love to hear from you! Fill out the form below and our team <br /> will get back to you shortly.</p>
      </div>
      <div className='w-[35%] h-[70%] bg-[#f5f7fa] mt-5 rounded-xl'>
        <form className='flex flex-col items-center pt-5'>

           <label className='self-start pb-2 pl-8 font-semibold'>Name</label>
          <input name="text" type="text" placeholder='Enter your Name' className='px-3 py-2 border border-gray-400 w-[90%] pb-3 rounded-lg' /><br />

          <label className='self-start pb-2 pl-8 font-semibold'>Email Address</label>
          <input name="email" type="email" placeholder='Enter your email' className='px-3 py-2 border border-gray-400 w-[90%] pb-3 rounded-lg' />
          <br />

          <label className='self-start pb-2 pl-8 font-semibold'>Message </label>
          <input name="tex-area" type="text-area" placeholder='write your message' className='px-3 py-2 border border-gray-400 w-[90%] pb-20 rounded-lg' />
          <br />



          <button className='w-[25%] h-10  bg-sky-700 text-white rounded-3xl'>Send Message</button>
        </form>
      </div>
    </div>
  )
}

export default Contact