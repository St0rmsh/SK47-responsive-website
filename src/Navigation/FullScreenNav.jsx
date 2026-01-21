import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useContext, useRef } from 'react'
import { NavbarContext } from '../context/NavContext'
import { NavLink } from 'react-router-dom'

const FullScreenNav = () => {


const fullNavLinksRef = useRef(null)
const [navOpen , setnavOpen] = useContext(NavbarContext)

const fullScreenRef = useRef(null)




useGSAP(() => {
  if (!navOpen) return

  
  gsap.set(".animations", { height: "100%" })
  gsap.set(".link", {
    rotateX: 0,
    opacity: 1,
    transformOrigin: "top"
  })
  gsap.set(".navlink", { opacity: 1 })

  gsap.set(fullScreenRef.current, {
    display: "block",
    pointerEvents: "auto"
  })

  const tl = gsap.timeline({
    defaults: { ease: "power4.out" }
  })

  tl.from(".animations", {
    height: 0,
    duration: 0.8,
    stagger: 0.15
  })
  .from(".link", {
    rotateX: 90,
    opacity: 0,
    stagger: 0.12
  }, "-=0.3")
  .from(".navlink", {
    opacity: 0
  }, "-=0.4")

}, { dependencies: [navOpen], scope: fullScreenRef })

const closeNav = () => {
  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(fullScreenRef.current, {
        display: "none",
        pointerEvents: "none"
      })
      setnavOpen(false)
    }
  })

  tl.to(".link", {
    rotateX: -90,
    opacity: 0,
    stagger: 0.08
  })
  .to(".animations", {
    height: 0,
    stagger: 0.12
  }, "-=0.2")
}

  return (
    <>
    <div ref={fullScreenRef} id='fullScreen' className='fullScreenNav hidden h-screen text-white w-full overflow-hidden z-50  absolute bg-black ' >
        <div className='h-screen w-full fixed overflow-hidden'>
     <div className='h-full w-full flex  '>
      <div className=' animations h-full w-1/5 bg-black'></div>
      <div className=' animations h-full w-1/5 bg-black'></div>
      <div className=' animations h-full w-1/5 bg-black'></div>
      <div className=' animations h-full w-1/5 bg-black'></div>
      <div className=' animations h-full w-1/5 bg-black'></div>
    </div>
        </div >
     <div ref={fullNavLinksRef} className='relative'>
           <div className='navlink  flex w-full justify-between items-start p-3'>
                  <NavLink to="/" className='lg:text-5xl text-3xl w-fit h-[20] font-serif'>SK47</NavLink>
                  <div onClick={closeNav} className='lg:h-18 h-10 relative lg:w-20 w-12 cursor-pointer '>
                    <div className='lg:h-28 h-16   absolute -rotate-45 origin-top w-[0.2vw] bg-[#D3FD50]'></div>
                    <div className='lg:h-28  h-16 absolute right-0 rotate-45 origin-top w-[0.2vw] bg-[#D3FD50]'></div>
                
                  </div>

        </div>
        <div className='py-20'>
           <div className="link origin-top border-t relative border-white overflow-hidden">
  <h1 className="font-serif text-[5vw] lg:leading-none uppercase text-center cursor-default py-3 lg:py-6">
    PROJECTS
  </h1>

  <div className="moveLink absolute inset-0 z-10 flex items-center bg-[#D3FD50] text-black">
    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        SEE EVERYTHING
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35563195/pexels-photo-35563195.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        SEE EVERYTHING
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="/robotics.jpg"
        alt=""
      />
    </div>

    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        SEE EVERYTHING
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35563195/pexels-photo-35563195.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        SEE EVERYTHING
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="/robotics.jpg"
        alt=""
      />
    </div>
  </div>
           </div>

            <div className="link origin-top border-t relative border-white overflow-hidden">
  <h1 className="font-serif text-[5vw] lg:leading-none uppercase text-center cursor-default py-3 lg:py-6">
    agence
  </h1>

  <div className="moveLink absolute inset-0 z-10 flex items-center bg-[#D3FD50] text-black">
    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        Know Us
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35394956/pexels-photo-35394956.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        Know Us
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/1325140/pexels-photo-1325140.jpeg"
        alt=""
      />
    </div>

    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        Know Us
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink- rounded-full object-cover"
        src="https://images.pexels.com/photos/31755628/pexels-photo-31755628.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        Know Us
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/5183724/pexels-photo-5183724.jpeg"
        alt=""
      />
    </div>
  </div>

            </div>

           <div className="link origin-top border-t relative border-white overflow-hidden">
  <h1 className="font-serif text-[5vw] lg:leading-none uppercase text-center cursor-default py-3 lg:py-6">
    contact
  </h1>

  <div className="moveLink absolute inset-0 z-10 flex items-center bg-[#D3FD50] text-black">
    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="h-[90px] w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/10807705/pexels-photo-10807705.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="h-[90px] w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35641255/pexels-photo-35641255.jpeg"
        alt=""
      />
    </div>

    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="h-[90px] w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/34564059/pexels-photo-34564059.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="h-[90px] w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35383157/pexels-photo-35383157.jpeg"
        alt=""
      />
    </div>
  </div>
  <div className="moveLink absolute inset-0 z-10 flex items-center bg-[#D3FD50] text-black">
    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/10807705/pexels-photo-10807705.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35641255/pexels-photo-35641255.jpeg"
        alt=""
      />
    </div>

    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/34564059/pexels-photo-34564059.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35383157/pexels-photo-35383157.jpeg"
        alt=""
      />
    </div>
  </div>
          </div>

            <div className="link origin-top border-y relative border-white overflow-hidden">
  <h1 className="font-serif text-[5vw] lg:leading-none uppercase text-center cursor-default py-3 lg:py-6">
    Blog
  </h1>

  <div className="moveLink absolute inset-0 z-10 flex items-center bg-[#D3FD50] text-black">
    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="h-[90px] w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/10807705/pexels-photo-10807705.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="h-[90px] w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35641255/pexels-photo-35641255.jpeg"
        alt=""
      />
    </div>

    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="h-[90px] w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/34564059/pexels-photo-34564059.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="h-[90px] w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35383157/pexels-photo-35383157.jpeg"
        alt=""
      />
    </div>
  </div>
  <div className="moveLink absolute inset-0 z-10 flex items-center bg-[#D3FD50] text-black">
    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/10807705/pexels-photo-10807705.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35641255/pexels-photo-35641255.jpeg"
        alt=""
      />
    </div>

    <div className="flex moveX items-center gap-10">
      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/34564059/pexels-photo-34564059.jpeg"
        alt=""
      />

      <h2 className="whitespace-nowrap font-serif text-xl lg:text-[3vw] leading-none uppercase">
        send us a fax
      </h2>

      <img
        className="lg:h-[90px] h-[50px] w-[120px] lg:w-[200px] shrink-0 rounded-full object-cover"
        src="https://images.pexels.com/photos/35383157/pexels-photo-35383157.jpeg"
        alt=""
      />
    </div>
  </div>
            </div>

            
             
        </div>
     </div>

    </div>
    </>
  )
}

export default FullScreenNav