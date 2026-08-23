import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import ProtectedRoutes from './components/ProtectedRoutes'
import { Cart, Home, Login, ProductDetails, Profile, Register, Shop, Dashboard, ProductListAdmin} from './pages/importPages'
import { Footer, Navbar, Sidebar, ProductCardHome, ProductSlider, Button } from './components/importComponents'
// import './App.scss'

function App() 
{
  return (
    <>
      <Navbar />
      <main>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        
        <Route element={<ProtectedRoutes allowedRoles={['admin']} />}>
          <Route path='/dashboard' element={<Dashboard />} />
        </Route>

      </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
