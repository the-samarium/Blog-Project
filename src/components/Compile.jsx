import React from 'react'
import Hero from './Hero'
import Signup from './Signup'
import { BrowserRouter, Routes, Route, Link, NavLink, createBrowserRouter,RouterProvider } from 'react-router-dom';
import Login from './Login';
const Compile = () => {
    const router=createBrowserRouter(
        [
          {
            path:'/',
            element:<Hero/>
          },
          {
            path:'/login',
            element:<Login/>
          },
          {
            path:'/signup',
            element:<Signup/>
          }
        ]
       )
    return (
        <div className='w-full rounded-sm flex flex-col justify-center items-center p-2'>
            <Hero/>
        </div>
    )
}

export default Compile