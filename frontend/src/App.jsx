import React from 'react'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'

import {createBrowserRouter,RouterProvider} from 'react-router'


function App() {

  const router = createBrowserRouter([
    {
      path:'/',
      element:<Home/>
    },
    {
      path:'/login',
      element:<Login/>
    },
    { 
      path:'/signup',
      element:<Signup/>
    },
    {
      path:'/dashboard',
      element:<Dashboard/>
    }
  ])

  return (
  <>
    <RouterProvider router={router} />
  </>
  )
}

export default App
