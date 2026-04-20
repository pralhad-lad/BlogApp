import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const Loader = () => {
  return (
    <>
    <Navbar/>
    <div className='flex justify-center items-center h-screen'>
        <div className='animate-spin rounded-full h-16 w-16 border-4 border-t-white border-gray-700'>

        </div>
    </div>
    <Footer/>
    </>
   
  )
}

export default Loader