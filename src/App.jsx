import React from 'react'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Collections from './pages/Collections'
import Profile from './pages/Profile'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Sidebar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/collections' element={<Collections/>}/>
        <Route path='/profile' element={<Profile/>}/>
      </Routes>
    </div>
  )
}

export default App