import React from 'react'
import Hero from './Hero'
import About from './About'
import Skills from './Skills'
import Projects from './Projects'
import Contact from './Contact'
import Chatbot from './Chatbot'

export default function Page () {
  return (
    <div>
        <Hero/>
        <About/>
        <Skills/>
        <Projects/>
        <Contact/>
        <Chatbot/>  
    </div>
  )
}
