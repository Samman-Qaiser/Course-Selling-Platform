import { SidebarProvider } from '@/components/ui/sidebar'
import React,{useEffect} from 'react'
import { AdminSidebar } from './Sidebar'
import AdminCourse from './Course'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { MdWavingHand } from "react-icons/md";

import { Avatar, AvatarImage } from '@radix-ui/react-avatar'
import { BookOpen, User2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate,Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { getCourse } from '@/redux/courseSlice'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import CourseCategoryPieChart from './PieChart'
import CourseEnrollmentBarChart from './BarChart'
const Dashboard = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const {user}=useSelector((state)=>state.auth)
  const {course}=useSelector((state)=>state.course)
  console.log('courses',course)
  const navigate=useNavigate()
    const dispatch=useDispatch()

  const getCreatorCourse=async () => {
  
  try{
    const {data}=await axios.get(`${BACKEND_URL}/api/course/creatorcourse`,{
      withCredentials:true
    })
    if(data.success){
     dispatch(getCourse(data.course))
     console.log("courses",data.course)
    }
    else{
      toast.error(data.message)
      console.log('error',error)
    }
  }
  catch(error){
    toast.error(error.message)
  }
}
const totalEnrolled = course.reduce((sum, curr) => {
  return sum + (curr.enrolledStudents?.length || 0);
}, 0);
 useEffect(()=>{
getCreatorCourse()
  },[])
  return (
    <>
       <SidebarProvider >
    <AdminSidebar />
    <div className='p-4 space-y-3 w-[80%] '>
    <div className='grid grid-cols-3 gap-2 w-[100%]'>
  <Card className='col-end-2 col-start-1 '>
  <CardHeader>
    <CardTitle className='flex items-center gap-2'><MdWavingHand className='text-yellow-400' size={25}/>Welcome, 
    <span className='text-[#733AFF]'>{user.name}</span></CardTitle>

  </CardHeader>
  <CardContent>
<Avatar>
  <AvatarImage src={user.imageUrl} className='w-30 rounded-full h-30  m-auto' />
</Avatar>
  </CardContent>
    <CardFooter>
      <Button className='bg-[#733AFF] m-auto' onClick={()=>navigate('/profile')}>Edit Profle</Button>
    </CardFooter>
      </Card>
   <div className='space-y-5'>
     <Card className=' flex justify-center text-[#733AFF] '>
  <CardHeader>
    <CardTitle className='flex items-center gap-2'><BookOpen className='' size={25}/>Total Number of courses<br />
 </CardTitle>

  </CardHeader>
  <CardContent>
   <p className=' text-center block text-4xl'>{course.length}</p>
  </CardContent>
 
      </Card>
       <Card className=' flex justify-center text-[#733AFF]'>
  <CardHeader>
    <CardTitle className='flex items-center gap-2'><User2Icon className='' size={25}/>Number of Enrolled Students
</CardTitle>

  </CardHeader>
  <CardContent>
<p className='text-center block text-4xl'>{totalEnrolled||"No Student Yet"}</p>
  </CardContent>
 
      </Card>
   </div>
       
      <Card className='h-80'>
        <CardHeader>
          <CardTitle>Statistics</CardTitle>
        </CardHeader>
        <CardContent>
        <CourseCategoryPieChart />
        </CardContent>
      </Card>
    </div>
    <div className='grid grid-cols-4 gap-2 w-[100%]'>
           <Card className='col-end-3 col-start-1'>
        <CardHeader>
          <CardTitle className='flex justify-between' >Your Courses <Button className='bg-[#733AFF]' onClick={()=>navigate('/createcourse')}>+ Course</Button></CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Title</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
          <>
  {course.slice(0, 4).map((item, index) => (
    <TableRow key={index}>
      <TableCell>
        <img
          src={item.courseThumnail}
          className="w-24 h-16 rounded-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-md"
          alt="Course Thumbnail"
        />
      </TableCell>
      <TableCell>{item.title}</TableCell>
    </TableRow>
  ))}

  {/* View More Link */}
  {course.length > 4 && (
    <TableRow>
      <TableCell colSpan={2}>
        <div className="text-center pt-4">
          <Link
            to="/admincourse"
            className="text-blue-600 hover:underline hover:text-blue-800 transition"
          >
            View All Courses →
          </Link>
        </div>
      </TableCell>
    </TableRow>
  )}
</>

             
            </TableBody>
          </Table>
        </CardContent>
      </Card>
         <Card className='col-end-5 col-start-3'>
        <CardHeader>
          <CardTitle className='flex justify-between' >Student Per Courses </CardTitle>
        </CardHeader>
        <CardContent className='h-[90%]'>
        <CourseEnrollmentBarChart />
        </CardContent>
      </Card>
      </div>
    
    </div>
</SidebarProvider>

    </>

  )
}

export default Dashboard