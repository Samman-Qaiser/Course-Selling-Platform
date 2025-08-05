import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const PaymentSuccess = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const location = useLocation()
 const navigate=useNavigate()
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search)
    const session_id = urlParams.get('session_id')
    const userid = urlParams.get('userid')
    const courseid = urlParams.get('courseid')

    const confirmEnrollment = async () => {
      try {
        const { data } = await axios.post(`${BACKEND_URL}/api/course/enrollcourse`, {
          session_id,
          courseid
        }, { withCredentials: true })

        if (data.success) {
          toast.success("🎉 You're enrolled successfully!")
           navigate('/profile')
        } else {
          toast.error(data.message)
        }
      } catch (error) {
        toast.error("❌ Enrollment verification failed.")
      }
    }

    if (session_id) confirmEnrollment()
  }, [location.search])

  return (
    <div className="min-h-screen flex items-center justify-center flex-col p-6">
      <h1 className="text-2xl font-bold text-green-600">Payment Successful</h1>
      <p className="text-gray-600">We're verifying your enrollment...</p>
    </div>
  )
}

export default PaymentSuccess
