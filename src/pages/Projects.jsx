import React from 'react'
import Projectscards from '../components/projects/Projectscards'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { NavLink, useNavigate } from 'react-router-dom'

const Projects = () => {

const navigate = useNavigate()

  const array = [
    {
      img1:    "https://k72.ca/images/caseStudies/Opto/thumbnailimage_opto.jpg?w=1280&h=960&s=938f0bfb3de1ff2a2846b884eec2d757",
      img2:     "https://images.pexels.com/photos/35571413/pexels-photo-35571413.jpeg",


    },
    {
        img1:       "https://images.pexels.com/photos/35641452/pexels-photo-35641452.jpeg",
        img2:      "https://images.pexels.com/photos/22710964/pexels-photo-22710964.jpeg",


    },
    {
      img1:    "https://images.pexels.com/photos/18289431/pexels-photo-18289431.jpeg",
      img2:     "https://images.pexels.com/photos/35592783/pexels-photo-35592783.jpeg",



    },
    {
      img1:    "https://images.pexels.com/photos/34170269/pexels-photo-34170269.jpeg",
      img2:     "https://images.pexels.com/photos/34424639/pexels-photo-34424639.jpeg"

    }
  ]
  
 const Links = [
    {
        name:"FB",
        link:"https://www.facebook.com"
    },
      {
        name:"IN",
        link:"https://www.linkedin.com"
    }
    ,
      {
        name:"IG",
        link:"https://www.instagram.com"
    }
] 

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function(){
    gsap.from(".divCards",{
      height:"100px",
      stagger:{
        amount:0.3
      },
      scrollTrigger:{
       trigger:".Div",
       start:"top 100%",
       end:"top -150%",
       scrub:true,
      }
    })
  })


  return (
   <>
    <div className='p-4'>
      <div className=' pt-[40vh]'>
        <h2 className='font-serif text-[10vw]  select-none uppercase'>Projects</h2>
      </div>
      <div className='lg:-mt-4 md:mt-10 mt-3 Div'>
        {array.map((e,idx )=>{
          return <div key={idx} className=' divCards  grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2  w-full h-[70vh] mb-5 gap-3  lg:gap-5 '>
          <Projectscards img1={e.img1} img2={e.img2} />
             </div>

        })}
        
      </div>
      
    </div>
     <div className=" w-full z-50 bg-black">
      <div className="flex items-center justify-between px-6 py-4">

        <div className="flex gap-3">
          {Links.map((item) => (
            <NavLink to={item.link}
              key={item.name}
              className="px-4 py-2 border border-white text-white
                         rounded-full text-sm font-medium
                         tracking-wide cursor-pointer
                         hover:bg-white hover:text-black
                         transition-all duration-300"
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <div
          className="flex items-center gap-3 px-6 py-2
                     border border-white rounded-full
                     text-white text-sm font-medium
                     tracking-wide cursor-pointer
                     hover:bg-white hover:text-black
                     transition-all duration-300"
        >
          <button onClick={()=>{
            navigate("/contact")
          }}>CONTACT</button>
          <span className="text-lg leading-none">♥</span>
        </div>

      </div>
    </div>
   </>
  )
}

export default Projects