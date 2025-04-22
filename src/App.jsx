import React, { use, useEffect } from 'react'
import { jsx } from 'react/jsx-runtime'
import  Home from './pages/Home/Home'
import {useNavigate, Routes, Route } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase' // Import your Firebase auth instance


import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for react-toastify



const App = () => {

  const navigate= useNavigate(); // Import useNavigate to programmatically navigate

  useEffect(() => {
    onAuthStateChanged(auth,async(user) => {
      if (user) {
        // User is signed in, you can access user details here
        console.log("Loggin in", user);
        navigate('/'); // Redirect to home page if user is signed in
      } else {
        // User is signed out
        console.log('Logged out');
        navigate('/login'); // Redirect to login page if user is not signed in
      }
    })
  }
  , [])
  return (
    <div>
      <ToastContainer theme='dark'/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/player/:id' element={<Player />} />
      </Routes>
    </div>
  )
}

export default App
//
/*created all necessary files so far:
css and jsx
components
pages

additionally added assests items in the folder
*/