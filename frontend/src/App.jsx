import { useState } from 'react'
import {BrowserRouter, Route, Routes} from "react-router-dom"
import './App.css'
import LandingPage from './pages/landing'

function App() {
  

  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage/>}/>

      </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App
