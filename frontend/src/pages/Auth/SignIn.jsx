import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios'
import { getUser } from '../../function/getUser';
import { Loader2 } from 'lucide-react';
const SignIn= () => {
 const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
   const [loading,setLoading]=useState(false)
   const navigate=useNavigate()
    const {getUserData}=getUser()
  const handleSubmit =async (e) => {
    try{
            e.preventDefault();
               setLoading(true)

    const user={
      email:email,
      password:password
    }
   const {data}=await axios.post(`${BACKEND_URL}/api/user/login`,user,{
    withCredentials:true
   })
   if(data.success){
     localStorage.setItem('isLogin', 'true');


  // Optional: Reset input fields
   setEmail('');
   setPassword('');
    setEmail("")
    setPassword("")
    await getUserData()
    navigate('/')
 
   }
   else{
    toast.error(data.message)
   }
    }
    catch(error){
      toast.error(error.message)
      console.log(error)
    }finally{
      setLoading(false)
    }
  
  };

  return (
    <div className="w-[100%] ">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Sign In</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
       
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input

              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#733AFF]"
              placeholder="••••••••"
            />
            <p className='text-[12px] text-blue-600 cursor-pointer py-1' onClick={()=>navigate('/forgot')}>Forgot Password?</p>
          </div>{loading ?  <button
            type="submit"
            className="w-full flex items-center gap-2 justify-center  bg-[#733AFF] text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
          >
          <Loader2 className="animate-spin" />  Please Wait
          </button>:
          <button
            type="submit"
            className="w-full bg-[#733AFF] text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
          >
            Sign In
          </button>}
        </form>
     
      </div>
    </div>
  );
};

export default SignIn;
