import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useRef } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Agence = () => {
gsap.registerPlugin(ScrollTrigger)

const navigate = useNavigate()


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

const imageDivRef = useRef(null)
const imageRef = useRef(null)

const imageArray = [
    "https://images.pexels.com/photos/35624742/pexels-photo-35624742.jpeg",
    "https://images.pexels.com/photos/35475025/pexels-photo-35475025.jpeg",
    "https://images.pexels.com/photos/35496265/pexels-photo-35496265.jpeg",
    "https://images.pexels.com/photos/33627055/pexels-photo-33627055.jpeg",
    "https://images.pexels.com/photos/7588014/pexels-photo-7588014.jpeg",
    "https://images.pexels.com/photos/35280355/pexels-photo-35280355.jpeg",
    "https://images.pexels.com/photos/35443625/pexels-photo-35443625.jpeg",
    "https://images.pexels.com/photos/35655771/pexels-photo-35655771.jpeg",
    "https://images.pexels.com/photos/35633125/pexels-photo-35633125.jpeg",
    "https://images.pexels.com/photos/18201278/pexels-photo-18201278.jpeg"
]

useGSAP(function(){
    gsap.to(imageDivRef.current,{
        scrollTrigger:{
            trigger:imageDivRef.current,
            start: "top 36.6%",
            end:"top -70%",
            pin:true,
            pinSpacing:true,
            pinReparent:true,
            pinType:"transform",
            scrub:1,
            anticipatePin:1,
            invalidateOnRefresh:true,
            onUpdate: (elem)=>{

                let imageIndex;

                if (elem.progress < 1) {
                imageIndex = Math.floor(elem.progress * imageArray.length)
                }else{
                    imageIndex = imageArray.length-1
                }
                imageRef.current.src = imageArray[imageIndex]
                
                
            }

        }
    })
})

  return (
    <>
   <div className='parent'>
    <div id='page1' className='py-25'>
    <div ref={imageDivRef} className='lg:h-[20vw] h-[30vw] w-[25vw] lg:w-[15vw] overflow-hidden absolute  lg:top-96 top-0 left-[40vw] rounded-xl lg:rounded-3xl' >
        <img ref={imageRef} className='h-full w-full object-cover' src="https://images.pexels.com/photos/35678403/pexels-photo-35678403.jpeg" alt="" />
    </div>
     <div className='font-serif relative'>
        <div className=' mt-[30vw] '><h1 className='lg:text-[18vw] text-[10vw] leading-[12vw] lg:leading-[17vw] text-center uppercase'>Sujit <br /> kumar</h1></div>
        <div className='lg:pl-[50%] pl-[18%] mt-10'><p className='lg:text-3xl text:sm '>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum illum consectetur eaque eius molestiae sed quo, qui, atque reprehenderit vitae voluptate minima, eligendi reiciendis. Natus rem numquam possimus iure delectus?</p></div>
    </div>
   </div>
   <div id='page2' className="h-screen pt-40">
    <div className="min-h-screen px-6 sm:px-10 lg:px-20 py-16 font-sans">

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

    <div>
      <h2 className="text-lg font-medium">Expertise</h2>
    </div>

    <div className="space-y-1  text-xl">
      <p>Strategy</p>
      <p>Advertising</p>
      <p>Branding</p>
      <p>Design</p>
      <p>Content</p>
    </div>

  </div>

  <div className="h-24 lg:h-40" />

  <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">

    <div className="max-w-md">
      <h3 className="mb-4 font-medium">
        Our Work_
      </h3>
      <p className="text-sm leading-relaxed">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
        Officia, porro. Voluptatibus doloremque neque repellendus 
        dignissimos, cumque reiciendis exercitationem.
      </p>
    </div>

    <div className="max-w-md">
      <h3 className="mb-4 font-medium">
        Our Creative_
      </h3>
      <p className="text-sm leading-relaxed">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
        Similique eveniet molestias, harum illo magnam modi 
        exercitationem obcaecati architecto.
      </p>
    </div>

    <div className="max-w-md">
      <h3 className="mb-4 font-medium">
        Our Culture_
      </h3>
      <p className="text-sm leading-relaxed">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
        Accusantium, dicta. Natus laborum beatae explicabo 
        perspiciatis pariatur.
      </p>
    </div>

  </div>

</div>


   </div>
    <div className="fixed bottom-0 left-0 w-full z-50 bg-black">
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
   </div>
    </>
  )
}

export default Agence