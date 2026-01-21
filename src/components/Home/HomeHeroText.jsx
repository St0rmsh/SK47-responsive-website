import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <>
  <div className='font-serif lg:mt-0  mt-70 text-white text-center pt-4'>
    <div  className='lg:text-[9vw]  text-6xl md:text-5xl uppercase leading-[14vw] lg:leading-[8vw]  flex items-center justify-center' >This is a </div>
    <div  className='lg:text-[9vw] text-6xl md:text-5xl uppercase   leading-[14vw] lg:leading-[8vw] flex items-start justify-center ' >Ani <div className='h-[7vw] w-[16vw] rounded-full overflow-hidden mt-2'><Video/></div> mated </div>
    <div className='lg:text-[9vw] text-6xl md:text-5xl uppercase   leading-[14vw]  lg:leading-[8vw]' >Website </div>
  </div>

    </>
  )
}

export default HomeHeroText