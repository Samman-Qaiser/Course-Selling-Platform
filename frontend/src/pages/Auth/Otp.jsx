import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import React, { useState } from 'react'

const Otp = () => {
       const [OTP,setOTP]=useState('')
  return (
      <div className='flex items-center justify-center h-[90vh]'>
         <Card  className='w-[40vw] space-y-5'>
            <CardHeader>
                <CardTitle className='text-center text-2xl p-3 text-[#733AFF]'>Enter OTP</CardTitle>
                <CardContent className='space-y-7'>
                    <Input type='text' placeholder='Enter OTP' value={OTP} onChange={(e)=>setOTP(e.target.value)}/>
                    <Button className='bg-[#733AFF] w-[100%] m-auto block'>Submit OTP</Button>
                </CardContent>
            </CardHeader>
         </Card>
        </div>
  )
}

export default Otp