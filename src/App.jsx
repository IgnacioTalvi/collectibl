import React from 'react'
import Sidebar from './components/Sidebar/Sidebar'
import Home from './pages/Home'
import Collections from './pages/Collections'
import Profile from './pages/Profile'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <div className="flex gap-4 p-6">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content / Dashboard */}
      <main className="flex-1 bg-gray-100">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/collections' element={<Collections />} />
          <Route path='/profile' element={<Profile />} />
        </Routes>
      </main>
    </div>
  )
}

export default App