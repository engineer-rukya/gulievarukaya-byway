// import { useState } from 'react'
import criclelogo from './assets/circle.svg'
import './App.scss'
import { LogoAstrology } from './components/LogoAstrology/LogoAstrology'

function App() {

  return (
  <main>
      <LogoAstrology href="#" img={criclelogo}/>
      <p className='a'>Astrology</p>
      <p className='b'>11 courses</p>
  </main>
  )
}

export default App

