import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Profile from './pages/profile'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Public_layout from './layouts/publicLayout'
import Jobs from './pages/jobs'
import Home from './pages/Home'
import CreateJob from './pages/CreateJob'
import Login from './pages/Login'
function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Public_layout />} >
              <Route index element={<Home />} />
              <Route path='Jobs' element={<Jobs/>} />
              <Route path='Profiles' element={<Profile/>} />
              <Route path='CreateJob' element={<CreateJob/>} />
              <Route path='LogIn' element={<Login/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
