import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import React, { useState } from 'react'

const Email = () => {
        const [email,setemail]=useState('')
  return (
   <div className='flex items-center justify-center h-[90vh]'>
      <Card  className='w-[40vw] space-y-5'>
         <CardHeader>
             <CardTitle className='text-center p-3 text-[#733AFF]'>Enter Your Email</CardTitle>
             <CardContent className='space-y-7'>
                 <Input type='text' placeholder='Enter New Password' value={email} onChange={(e)=>setemail(e.target.value)}/>
                 <Button className='bg-[#733AFF] w-[100%] m-auto block'>Submit Email</Button>
             </CardContent>
         </CardHeader>
      </Card>
     </div>
  )
}

export default Email