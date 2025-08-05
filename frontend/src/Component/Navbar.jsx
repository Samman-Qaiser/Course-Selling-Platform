import React, { useContext } from 'react'
import { GraduationCap, HandIcon, WavesIcon } from 'lucide-react'
import { Link, useNavigate, useNavigation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { MdWavingHand } from "react-icons/md";
import { Badge } from '@/components/ui/badge.jsx'
import { toast } from 'react-toastify';
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux';
import { userLoggedOut } from '@/redux/authSlice';

const Navbar = () => {
   const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
 const { isLogin, user } = useSelector((state) => state.auth);
  const navigate=useNavigate()
 const dispatch=useDispatch()
   const handleLogout= async () => {
       try{
   const {data}=await axios.post(`${BACKEND_URL}/api/user/logout`,{
    withCredentials:true
   })
   if(data.success){
    toast.success('Usser logged out succesfully')
    dispatch(userLoggedOut())
    navigate('/')
   }
   else{
    toast.error(data.message)
   }
    }
    catch(error){
      toast.error(error.message)
      console.log(error)
    }
    }
    return (
        <nav className="bg-white shadow-md px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link to='/' >
                    <div className="flex items-center space-x-2">

                        <GraduationCap className="w-6 h-6 text-blue-600" />
                        <span className="text-xl font-semibold text-gray-800">EduMaster</span>


                    </div>
                </Link>
                {/* Navigation Links */}
                <div className="hidden md:flex space-x-6 text-gray-600 font-medium">
                    <Link to="/" className="hover:text-blue-600 transition">Home</Link>
                    <Link to="/courses" className="hover:text-blue-600 transition">Courses</Link>
                    <Link  to='/about' className="hover:text-blue-600 transition cursor-pointer">About</Link>
                      { user?.role==='instructor' && <Link to='/admindashboard' className="hover:text-blue-600 transition">Admin Dashboard</Link>}  
                </div>

                {/* Login Button */}
              {isLogin ? (
  <div className='flex items-center gap-2'>
  <Link to='/profile'>
        <Badge variant='outline' className='p-2 rounded-4xl text-normal text-[0.8rem] '>
    <MdWavingHand className='text-yellow-400 text-[1rem]' size={54} /> Hi,   {user.name}
  </Badge>
  </Link>
   
  <Button variant={'outline'} onClick={handleLogout} className='bg-[#733AFF] text-white'>
       Logout
  </Button>
 
  </div>
) : (
  <div>
    <Link
      to="/auth"
      className="bg-[#733AFF] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
    >
      Login
    </Link>
  </div>
)}

              
            </div>
        </nav>
    )
}

export default Navbar
