import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <aside>
        <h1 className="text-2xl font-bold mb-6">Collectibl</h1>
        <ul>
           <Link to='/'><li>Home</li></Link>
           <Link to='/collections'><li>Collections</li></Link>
           <Link to='/profile'><li>Profile</li></Link> 
        </ul>
    </aside>
  )
}

export default Sidebar