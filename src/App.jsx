import { useRef, useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Navbar from './Navigation/Navbar'
import FullScreenNav from './Navigation/FullScreenNav'
import Contact from './pages/Contact'
import ProjectDetails from './components/projects/ProjectDetails'

function App() {



  return (
    <>
  <div className='overflow-x-hidden'>
      <Navbar/>
    <FullScreenNav/>
  
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/agence' element={<Agence/>} />
      <Route path='/projects' element={<Projects/>} />
      <Route path='/projects/:id' element={<ProjectDetails/>} />
      <Route path='/contact' element={<Contact/>} />
    </Routes>
  </div>
     
    </>
  )
}

export default App
