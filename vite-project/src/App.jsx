import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Component/Home.jsx'
import Blog from './Component/Blog.jsx'
import About from './Component/About.jsx'
import Navbar from "./Component/Navbar.jsx";

function App() {
  

  return (
    <>
      <div>
        <Home />
        <Blog />
        <About />
        <Navbar />
      </div>
        
    </>
  )
}

export default App
