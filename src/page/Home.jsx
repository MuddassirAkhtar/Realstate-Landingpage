import React from 'react'
import Hero from "../components/hero/Hero"
import Intro from '../components/intro/Intro'
import Gallary from '../components/Gallary/Gallary'
import About from '../components/About/About'

const Home = () => {
  return (
    <div>
      <Hero/>
      <Intro/>
      <Gallary/>
      <About/>
    </div>
  )
}

export default Home