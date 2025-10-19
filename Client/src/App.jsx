import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Register from './pages/signup'
import Login from './pages/login'
import Home from './pages/Home'
import Profile from './pages/Profile'
import ChatBox from './pages/ChatBox'

export default function App() {
  const router = createBrowserRouter([
    {
      path : "/",
      element : <Home />
    },
    {
      path : "/signup",
      element : <Register />
    },
    {
      path : "/login",
      element : <Login />
    },
    {
      path : "/profile",
      element : <Profile />
    },
    {
      path : "/chatbot",
      element : <ChatBox />
    },
  ])
  return (
    <RouterProvider router = {router} />
  )
}
