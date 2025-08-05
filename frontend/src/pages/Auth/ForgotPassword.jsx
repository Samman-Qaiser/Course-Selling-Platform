import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
const ForgotPassword = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const [email, setemail] = useState('')
  const [Password, setPassword] = useState('')
  const [OTP, setOTP] = useState('')
  const [isOtpsubmitted, setisOtpsubmitted] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)
  const navigate=useNavigate()
  const handleEmailSumbt = async (e) => {
    try {

      e.preventDefault()
      const { data } = await axios.post(`${BACKEND_URL}/api/user/sendotp`, {email},{
        withCredentials: true
      })
      if (data.success) {
        toast.success(data.message)
        setIsEmailSent(true)
      }
      else {
        toast.error(data.message)
      }
    }
    catch (error) {
      toast.error(error.message)
      console.log(error)
    }
  }
  const handleotpSubmit = async (e) => {
    e.preventDefault()
    setisOtpsubmitted(true)
  }
const PasswordUpdate=async(e)=>{
   try {
      e.preventDefault()
        const user={
                email:email,
                  otp: OTP.trim(),
                password:Password
              }
      const { data } = await axios.post(`${BACKEND_URL}/api/user/forgotpassword`,user, {
        withCredentials: true
      })
      if (data.success) {
        toast.success(data.message)
       navigate('/')
      }
      else {
        toast.error(data.message)
      }
    }
    catch (error) {
      toast.error(error.message)
    }
}
  return (
    <div className='flex items-center justify-center h-[90vh]'>
      {!isEmailSent &&
        <Card className='w-[40vw] space-y-5'>
          <CardHeader>
            <CardTitle className='text-center p-3 text-[#733AFF]'>Enter Your Email</CardTitle>
            <CardContent className='space-y-7'>
              <Input type='text' placeholder='Enter New Password' value={email} onChange={(e) => setemail(e.target.value)} />
              <Button className='bg-[#733AFF] w-[100%] m-auto block' onClick={handleEmailSumbt}>Submit Email</Button>
            </CardContent>
          </CardHeader>
        </Card>}
      {isEmailSent && !isOtpsubmitted &&
        <Card className='w-[40vw] space-y-5'>
          <CardHeader>
            <CardTitle className='text-center text-2xl p-3 text-[#733AFF]'>Enter OTP</CardTitle>
            <CardContent className='space-y-7 flex items-center justify-center flex-col'>
            <InputOTP className='m-auto block w-[90%]' maxLength={6} value={OTP} onChange={setOTP} >
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
              </InputOTP>
              {/* <Input type='text' placeholder='Enter OTP' value={OTP} onChange={(e)=>setOTP(e.target.value)} /> */}
              <Button className='bg-[#733AFF] w-[100%] m-auto block' onClick={handleotpSubmit}>Submit OTP</Button>
            </CardContent>
          </CardHeader>
        </Card>
      }
      {isEmailSent && isOtpsubmitted &&
        <Card className='w-[40vw] space-y-5'>
          <CardHeader>
            <CardTitle className='text-center p-3 text-[#733AFF]'>Forgot Password</CardTitle>
            <CardContent className='space-y-7'>
              <Input type='text' placeholder='Enter New Password' value={Password} onChange={(e) => setPassword(e.target.value)} />
              <Button className='bg-[#733AFF] w-[100%] m-auto block' onClick={PasswordUpdate}>Submit Password</Button>
            </CardContent>
          </CardHeader>
        </Card>}

    </div>
  )
}

export default ForgotPassword