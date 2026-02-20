import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";

const Reference = () => {
  return (
    <div className='w-screen h-[89vh] bg-indigo-100 flex flex-col items-center pt-[4%]'>
      <div className='w-[60%] h-[25%]'>
        <h1 className='text-center text-4xl font-bold text-blue-800'>Learning <span className='text-yellow-500'>Resources</span></h1>
        <p className='text-center text-lg pt-6 tracking-wide'>Explore trusted educational materials,references, and platforms that help you expand your learnoing horizon.</p>
      </div>
      <div className='w-[70%] h-[40%] flex items-center justify-center gap-10'>
        <div className='w-[30%] h-[80%] bg-blue-800 rounded-lg flex items-end'>
          <div className='w-full h-[97%] bg-white rounded-lg'>
            <h1 className='text-center text-xl font-semibold text-blue-900 pt-4'>Khan Academy</h1>
            <p className='text-center text-md font-normal pt-3'>Free world-class education for anyone,anywhere.</p>
            <span className='flex items-center justify-center text-yellow-400 pt-5'>Visit Website <FaLongArrowAltRight className='flex text-center' /></span>
          </div>
        </div>
        <div className='w-[30%] h-[80%] bg-yellow-400 rounded-lg flex items-end'>
          <div className='w-full h-[97%] bg-white rounded-lg'>
            <h1 className='text-center text-xl font-semibold text-blue-900 pt-4'>Coursera</h1>
            <p className='text-center text-md font-normal pt-3'>Learn from top universities and <br />organization online.</p>
            <span className='flex items-center justify-center text-yellow-400 pt-5'>Visit Website <FaLongArrowAltRight className='flex text-center' /></span>
          </div>
        </div>
        <div className='w-[30%] h-[80%] bg-blue-800 rounded-lg flex items-end'>
          <div className='w-full h-[97%] bg-white rounded-lg'>
            <h1 className='text-center text-xl font-semibold text-blue-900 pt-4'>edx</h1>
            <p className='text-center text-md font-normal pt-3'>Access high-quality courses from <br />global universities and experts.</p>
            <span className='flex items-center justify-center text-yellow-400 pt-5'>Visit Website <FaLongArrowAltRight className='flex text-center' /></span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reference