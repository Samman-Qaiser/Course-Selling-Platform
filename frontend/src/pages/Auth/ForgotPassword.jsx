import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Loader2 } from 'lucide-react'

const ForgotPassword = () => {
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
  const [email, setemail] = useState('')
  const [Password, setPassword] = useState('')
  const [OTP, setOTP] = useState('')
  const [isOtpsubmitted, setisOtpsubmitted] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [resendTimer, setResendTimer] = useState(60)
  const navigate = useNavigate()

  // Countdown for resend button
  useEffect(() => {
    if (isEmailSent && resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendTimer, isEmailSent])

  const handleEmailSubmit = async (e) => {
    try {
      e.preventDefault()
      setLoading(true)
      const { data } = await axios.post(`${BACKEND_URL}/api/user/sendotp`, { email }, {
        withCredentials: true
      })
      if (data.success) {
        toast.success(data.message)
        setIsEmailSent(true)
        setResendTimer(60)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleOtpSubmit = async (e) => {
    try {
      e.preventDefault()
      setLoading(true)
      const otp = OTP.trim()
      const { data } = await axios.post(`${BACKEND_URL}/api/user/verifyotp`, { otp, email }, {
        withCredentials: true
      })
      if (data.success) {
        setisOtpsubmitted(true)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Request failed")
    } finally {
      setLoading(false)
    }
  }

  const PasswordUpdate = async (e) => {
    try {
      e.preventDefault()
      setLoading(true)
      const user = {
        email,
        password: Password
      }
      const { data } = await axios.post(`${BACKEND_URL}/api/user/forgotpassword`, user, {
        withCredentials: true
      })
      if (data.success) {
        toast.success(data.message)
        navigate('/auth')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = () => {
    if (resendTimer === 0) {
      handleEmailSubmit(new Event('resend')) // trigger original function
    }
  }

  return (
    <div className='flex items-center justify-center h-[90vh]'>
      {/* Step 1 - Enter Email */}
      {!isEmailSent &&
        <Card className='w-[40vw] space-y-5'>
          <CardHeader>
            <CardTitle className='text-center p-3 text-[#733AFF]'>Enter Your Email</CardTitle>
            <CardContent className='space-y-7'>
              <Input type='email' placeholder='Enter your email' value={email} onChange={(e) => setemail(e.target.value)} />
              <Button
                className='bg-[#733AFF] w-full'
                onClick={handleEmailSubmit}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Please wait
                  </>
                ) : 'Submit Email'}
              </Button>
            </CardContent>
          </CardHeader>
        </Card>}

      {/* Step 2 - OTP Verification */}
      {isEmailSent && !isOtpsubmitted &&
        <Card className='w-[40vw] space-y-5'>
          <CardHeader>
            <CardTitle className='text-center text-2xl p-3 text-[#733AFF]'>Enter OTP</CardTitle>
            <CardContent className='space-y-7 flex items-center justify-center flex-col'>
              <InputOTP className='m-auto block w-[90%]' maxLength={6} value={OTP} onChange={setOTP}>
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

              <Button
                className='bg-[#733AFF] w-full'
                onClick={handleOtpSubmit}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Please wait
                  </>
                ) : 'Submit OTP'}
              </Button>

              <Button
                variant="outline"
                className="mt-3 text-sm"
                onClick={handleResendOtp}
                disabled={resendTimer > 0}
              >
                {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
              </Button>
            </CardContent>
          </CardHeader>
        </Card>
      }

      {/* Step 3 - New Password */}
      {isEmailSent && isOtpsubmitted &&
        <Card className='w-[40vw] space-y-5'>
          <CardHeader>
            <CardTitle className='text-center p-3 text-[#733AFF]'>Set New Password</CardTitle>
            <CardContent className='space-y-7'>
              <Input type='password' placeholder='Enter New Password' value={Password} onChange={(e) => setPassword(e.target.value)} />
              <Button
                className='bg-[#733AFF] w-full'
                onClick={PasswordUpdate}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Please wait
                  </>
                ) : 'Submit Password'}
              </Button>
            </CardContent>
          </CardHeader>
        </Card>}
    </div>
  )
}

export default ForgotPassword
