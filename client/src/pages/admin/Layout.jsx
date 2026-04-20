import React from 'react'
import { assets } from '../../assets/assets'
import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/admin/Sidebar';
import { useAppContext } from '../../context/AppContext';

const Layout = () => {

    const { token, axios, setToken, navigate } = useAppContext()

    
    const logout = ()=>{
        localStorage.removeItem('token')
        axios.defaults.headers.common["Authorization"] = null;
        setToken(null)
        navigate('/')
    }

  return (
    <>
        <div className='flex items-center justify-between py-2 h-[70px] px-4 sm:px-12 border-b border-gray-300'>
            <img src={assets.logo} alt="logo" className='w-32 sm:w-40 cursor-pointer' onClick={()=>navigate('/')}/>
            <button className='text-sm px-8 py-2 bg-primary text-white rounded-full cursor-pointer' onClick={logout}>Logout</button>
        </div>   

        <div className='flex h-[calc(100vh - 70px)]'>
           {/* This sidebar is a component so i can use this for multiple times */}
           <Sidebar/> 
           {/* this is outlet where render all the childs */}
            <Outlet/>
                 
            
        </div>
    </>
  )
}

export default Layout