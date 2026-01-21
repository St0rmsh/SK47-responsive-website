import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'
import { useLocation } from 'react-router-dom'

const Animation = ({children}) => {

    const animationsRef = useRef(null)
    const renderPages = useRef(null)

    const currentRoute = useLocation().pathname
    

  useGSAP(function(){

      const tl = gsap.timeline()


     tl.to(animationsRef.current,{
    display:"block"
  })

  gsap.from(".animation",{
    height:0,
    stagger:{
     amount:-0.5,
    }
  })
  tl.to(".animation",{
    y:"100%",
     stagger:{
     amount:-0.5,
    }

  })
  tl.to(animationsRef.current,{
    display:"none"
  })
   tl.to(".animation",{
    y:"0%",

  })
  tl.from(renderPages.current,{
    opacity:0,
    delay:0.2,
    scale:1.2,
  })
  },[currentRoute])
  return (
    <>
    <div>
     <div ref={animationsRef} className='h-screen w-full  fixed z-20 top-0'>
      <div className='h-full w-full flex  '>
      <div className=' animation h-full w-1/5 bg-black'></div>
      <div className=' animation h-full w-1/5 bg-black'></div>
      <div className=' animation h-full w-1/5 bg-black'></div>
      <div className=' animation h-full w-1/5 bg-black'></div>
      <div className=' animation h-full w-1/5 bg-black'></div>
    </div>
  </div>
     <div ref={renderPages}>{children}</div>
    </div>
   
    </>
  )
}

export default Animation