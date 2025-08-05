import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios'
import { useDispatch } from 'react-redux';
import { setUser } from '@/redux/authSlice';

   
const AuthContext = createContext();
  
 export  const getUser= async () => {
   const dispatch=useDispatch()
    try{
   
      const {data}=await axios.get('http://localhost:5000/api/user/userinfo',{
        withCredentials:true
      })
         if(data.success){
             dispatch(setUser(data.userData));
    
         }
       
    }
    catch(error){
     toast.error(error.mesage)
     console.log(error)
      setLoading(false)
    }
  }

const AuthContextProvider = ({ children }) => {
  const dispatch=useDispatch()
  const [isLogin,setIsLogin]=useState(false)
  const [userData,setuserData]=useState('')

  const value = {
    isLogin,setIsLogin,getUser,userData
  }; // put your auth logic or state here

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
export { AuthContext };
