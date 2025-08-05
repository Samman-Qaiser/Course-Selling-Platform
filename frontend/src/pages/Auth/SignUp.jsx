import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios'
import { getUser } from '../../function/getUser';

import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
const SignUp = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
      const {getUserData}=getUser()
  const [showPass,setShowPass]=useState(false)    
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('student');
  const [password, setPassword] = useState('');
  const [name, setname] = useState('');
  const [loading,setLoading]=useState(false)
  const navigate = useNavigate()
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
 setLoading(true)
      const user = {
        name: name,
        email: email,
        password: password,
        role: role
      }

      const { data } = await axios.post(`${BACKEND_URL}/api/user/register`, user, {
        withCredentials: true
      })
      if (data.success) {
        toast.success('Usser registered succesfully')
        setEmail("")
        setPassword("")
        setname("")
        setRole('student');
       await getUserData()
        navigate('/')

      }
      else {
        toast.error(data.message)
      }
    }
    catch (error) {
      toast.error(error.message)
      console.log(error)
    }finally{
      setLoading(false)
    }

  };

  return (
    <div className="">
      <div className=" w-full bg-white p-8 rounded-md shadow-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Sign Up</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setname(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Tour Name"
            />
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
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 
              focus:ring-[#733AFF]"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <div className="flex gap-6 items-center">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="student"
                  checked={role === 'student'}
                  onChange={(e) => setRole(e.target.value)}
                  className="form-radio text-[#733AFF]"
                />
                <span className="text-sm text-gray-700">Student</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="instructor"
                  checked={role === 'instructor'}
                  onChange={(e) => setRole(e.target.value)}
                  className="form-radio text-[#733AFF]"
                />
                <span className="text-sm text-gray-700">Instructor</span>
              </label>
            </div>
          </div>
           {loading ? <Button><Loader2 className='animate-spin'/> Please Wait</Button>:
             <button
            type="submit"
            className="w-full bg-[#733AFF] text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
          >
            Sign Up
          </button>}
        
        </form>

      </div>
    </div>
  );
};

export default SignUp;
