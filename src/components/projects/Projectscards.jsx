import React from 'react'
import { useNavigate } from 'react-router-dom'

const Projectscards = ({img1,img2}) => {

  const navigate = useNavigate()
  

  return (
    <>
          <div className=' h-full group relative hover:rounded-[5vw] overflow-hidden transition-all'>
          <img className='w-full  h-full object-cover ' src={img1} alt="" />
          <div className=' opacity-0 group-hover:opacity-100 transition-all  absolute top-0 flex items-center left-0 h-full w-full justify-center cursor-pointer'>
            <h2 onClick={()=>{
              navigate("/Projects/:id")
            }} className='text-4xl rounded-full px-4 font-serif uppercase border-2 border-white p-2 text-white'>View Project</h2>
          </div>
          </div>
          <div className=' h-full mb-8 group relative  hover:rounded-[5vw] overflow-hidden transition-all'>
          <img className='w-full  h-full object-cover ' src={img2} alt="" />
           <div className=' opacity-0 group-hover:opacity-100 transition-all  absolute top-0 flex items-center left-0 h-full w-full justify-center cursor-pointer'>
            <h2 onClick={()=>{
              navigate("/Projects/:id")
            }}
             className='text-4xl rounded-full px-4 font-serif uppercase border-2 border-white p-2 text-white'>View Project</h2>
          </div>
          </div>
    </>
  )
}

export default Projectscards