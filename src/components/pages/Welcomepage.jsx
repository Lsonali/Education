import React from 'react'
import welcomegif from '../../assets/welcomegif.gif'
const Welcomepage = () => {
    return (
        <div className='w-screen h-[89vh] bg-indigo-100 flex items-center justify-center flex-col gap-3'>
            <p className='text-3xl font-semibold font-serif text-blue-800 tracking-wider'>welcome To</p>
            <h1 className='text-3xl font-bold font-serif text-yellow-500'>EduSphere</h1>
            <div className='w-[20%] h-[40%]'>
                <img src={welcomegif} alt="" className='h-full w-full rounded-lg' />
            </div>
        </div>
    )
}

export default Welcomepage