import { useState } from 'react'
import './App.css'
import Home from './Components/Home/Home'
import Blog from './Components/Blog/Blog'
import About from './Components/About/About'
import Layout from './Components/Layout/Layout'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'
import Notfound from './Components/Notfound/Notfound'
import BlogDetails from './Components/BlogDetails/BlogDetails';




let x = createBrowserRouter([

  {path: "", element: <Layout/>, 
    children:[

      {index: true , element: <Home/>},
      {path: "Blog" , element: <Blog/>},
      {path: "About" , element: <About/>},
      { path: "Blog/:id" , element: <BlogDetails/> },
      {path: "*" , element: <Notfound/>},
  ]
}

])

function App() {
 

  return <>
      
     <RouterProvider router={x} ></RouterProvider>
    
    </>
  
}

export default App
