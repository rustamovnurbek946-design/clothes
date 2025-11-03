import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import Products from './pages/Products'
import Profile from './pages/Acccaunt'
import About from './pages/About'
import Location from './pages/Location'
import Buyers from './pages/Buyers'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout />}>
         <Route  index element={<Products/>   } />
         <Route  path='account' element={<Profile/>   } />
         <Route  path='about' element={<About/>   } />
         <Route path="location" element={<Location />} />
         <Route path="buyers" element={<Buyers />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App