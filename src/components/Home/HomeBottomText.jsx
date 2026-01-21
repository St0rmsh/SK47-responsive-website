import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <>
    <div className='font-serif flex items-center justify-center gap-6 text-white'>
        <div className=' '><Link className='text-[5.5vw] leading-[6vw] border-2 uppercase rounded-full px-6 hover:border-[#D3FD50] hover:text-[#D3FD50]' to="/agence">Agence</Link></div>
        <div className=''><Link className='text-[5.5vw] border-2 leading-[6vw] uppercase rounded-full px-6 hover:border-[#D3FD50] hover:text-[#D3FD50] ' to="/projects">Projects</Link></div>
    </div>
    </>
  )
}

export default HomeBottomText