import React from 'react'
import Header from './Components/Header'
import Hero from './Components/Hero'
import Services from './Components/Services'
import About from './Components/About'
import Tips from './Components/Tips'
import BookAppointment from './Components/BookAppointment'
import Testimonials from './Components/Testimonials'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <Services/>
      <About/>
      <Tips/>
      <BookAppointment/>
      <Testimonials/>
      <Footer/>
    </div>
  )
}

export default App