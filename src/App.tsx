// import { useState } from 'react'
import criclelogo from './assets/circle.svg'
import './App.scss'
import { CartsApp } from './components/CartsApp/CartsApp'
import coverlogo from './assets/cover.svg'

function App() {

  return (
  <main>
    {/* первое задание короч*/}
    {/* <div className="cart_1">
      <CartsApp href="#" img={criclelogo}/>
      <p className='a'>Astrology</p>
      <p className='b'>11 courses</p>
      </div> */}
    {/* второе */}
      <div className="cart_1">
      <CartsApp href="#" img={coverlogo}/>
      <p className='c'>Beginner’s Guide to Design</p>
      <p className='d'>By Ronald Richards</p>
      <p className='c'>$149.9</p>

      </div>
  </main>
  )
}

export default App

