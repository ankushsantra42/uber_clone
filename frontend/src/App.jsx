import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Start from './pages/start'
import UserLogin from './pages/userLogin'
import UserSignup from './pages/userSignup'
import CaptainLogin from './pages/captainLogin'
import CaptainSignup from './pages/captainSignup'
import Home from './pages/Home'
import UserProtected from './pages/userProtected'
import UserLogout from './pages/userLogout'
import CaptainHome from './pages/captainHome'
import CaptainProtected from './pages/captainprotected'
import CaptainLogout from './pages/CaptainLogout'
import Riding from './pages/Riding'
import CaptainRiding from './pages/CaptainRiding'
//import CaptainProtected from './pages/captainProtected'
//import CaptainLogout from './pages/captainLogout'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div >
        <Routes>
          <Route  path='/'  element={<Start />} />
          <Route  path='/login'  element={<UserLogin />} />
          <Route  path='/signup'  element={<UserSignup />} />
          <Route path='/riding' element={<Riding />} />
          <Route  path='/captain-login'  element={<CaptainLogin />} />
          <Route  path='/captain-signup'  element={<CaptainSignup />} />
          <Route path='/Home'  
          element={<UserProtected>
            <Home />
            </UserProtected>} />
          <Route path='/user-logout' element={<UserProtected> <UserLogout /> </UserProtected>} />
            <Route path='/captain-home' element={<CaptainProtected> <CaptainHome /> </CaptainProtected>} />
          <Route path='/captain-logout' element={<CaptainProtected> <CaptainLogout /> </CaptainProtected>} />
          <Route path='/captain-riding' element={<CaptainProtected> <CaptainRiding /> </CaptainProtected>} />
        </Routes>
      </div>
    </>
  )
}

export default App
