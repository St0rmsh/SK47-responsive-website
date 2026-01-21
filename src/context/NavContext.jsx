import React, { createContext, useEffect } from 'react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

export const NavbarContext = createContext()
export const NavbarColorContext = createContext()

const NavContext = ({children}) => {

  const [navColor, setnavColor] = useState("white")

const [navOpen, setnavOpen] = useState(false)

const locate = useLocation().pathname

useEffect(function(){
  if (locate == '/projects' || locate== '/agence' ||  locate=="/Projects/:id") {
    setnavColor("black")
  }else{
    setnavColor("white")
  }
})


  return (
    <div>
       <NavbarContext.Provider value={[navOpen,setnavOpen]}>
        <NavbarColorContext.Provider value={[navColor,setnavColor]}>
           {children}
        </NavbarColorContext.Provider>
       </NavbarContext.Provider>
    </div>
  )
}

export default NavContext