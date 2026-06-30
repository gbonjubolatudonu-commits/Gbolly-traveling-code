import React from 'react'
import Header from './Components/Header'
import Login from './Components/Login'
import About from './Components/About'
import content from './Components/Content'
import { Navigate, Route, Routes } from 'react-router-dom'
import Register from './Components/Register'
import {AuthProvider, useAuth} from './lib/context'


const PrivateRoute = ({children}) =>{
   const { user, loading} = useAuth();

   if (loading) {
    return;
   }
  if (!user) {
    return <Navigate to= '/login' replace />
  }
   return children
 }
function App() {
  return (
    <>
    <AuthProvider>
      <Routes>
        <Route path='/' element={<Header/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register/>} />
        <Route path='/about' element={<About/>} />
      </Routes>
    </AuthProvider>
    </>
  )
}

export default App
