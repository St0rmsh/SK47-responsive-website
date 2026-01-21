import React, { useContext, useRef } from 'react'
import { NavbarColorContext, NavbarContext } from '../context/NavContext'
import { NavLink } from 'react-router-dom'

const Navbar = () => {

  const navRef = useRef(null)
  const barRef1 = useRef(null)
  const barRef2 = useRef(null)


  const [navColor,setnavColor] = useContext(NavbarColorContext)

  const [navOpen, setnavOpen] = useContext(NavbarContext)



  return (
    <>
    <div className={`flex  fixed top-0 w-full items-start justify-between z-10 text-${navColor} `}>
      <NavLink to="/" className='lg:text-5xl md:text-3xl text-2xl w-fit h-[20] font-serif '>SK47</NavLink>

     <div
       onClick={()=>{
        setnavOpen(true)
       }}
       onMouseEnter={()=>{
      navRef.current.style.height = "100%"
      barRef1.current.style.backgroundColor = "black"
      barRef2.current.style.backgroundColor = "black"
     }}  
     onMouseLeave={()=>{
            navRef.current.style.height = "0%"
                  barRef1.current.style.backgroundColor = "white"
                  barRef2.current.style.backgroundColor = "white"


     }}
      className='h-[6vh] w-[35vw] lg:w-[25vw] relative bg-black '>      
     <div ref={navRef} className='bg-[#D3FD50] absolute top-0  h-0 w-full transition-all'></div>
     <div>
      <div ref={barRef1} className='absolute  h-[0.1vw] w-[9vw] lg:w-[7vw] bottom-6   right-6 bg-white'></div>
     <div ref={barRef2} className='absolute h-[0.1vw] w-[5vw] lg:w-[4vw] bottom-4.5   right-6 bg-white'></div>

     </div>
     </div>   
    </div>
    </>
  )
}

export default Navbar