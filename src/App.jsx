import React from 'react'
import Navbar from './components/Navbar'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'
import Hero from './components/Hero'
import About from './components/About'
gsap.registerPlugin(ScrollTrigger,SplitText)
const App = () => {
  return (
   <main  >
    <Navbar/>
    <Hero/>
    <About/>
    <div className='h-dvh'></div>
   </main>
  )
}

export default App
