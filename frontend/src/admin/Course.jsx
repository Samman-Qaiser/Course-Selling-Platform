import { SidebarProvider } from '@/components/ui/sidebar'
import React, { useEffect } from 'react'
import { AdminSidebar } from './Sidebar'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog"
import { Link } from 'react-router-dom'
import { Delete, SquarePen } from 'lucide-react'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { getCourse } from '@/redux/courseSlice'
import { Badge } from '@/components/ui/badge'

const AdminCourse = () => {
  const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const dispatch=useDispatch()
  const {course}=useSelector((state)=>state.course)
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
const deleteCourse = async (id) => {
  try {
    const { data } = await axios.delete(`${BACKEND_URL}/api/course/delete`, {
      data: { _id: id },  // ✅ send _id in request body
      withCredentials: true
    });
    if (data.success) {
      toast.success("Course Deleted Successfully");
    }
  } catch (error) {
    toast.error(error.message);
  }
};

  useEffect(()=>{
getCreatorCourse()
  },[deleteCourse])
  return (
    <>
      <SidebarProvider >
        <AdminSidebar />
        <div className='p-4 w-[100%]'>
          <Button className='bg-[#733AFF]'><Link to='/createcourse'>Create Course</Link></Button>
          <Table className='mt-3'>
  <TableCaption>A list of your Courses</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead >Course</TableHead>
           <TableHead>Title</TableHead>
      <TableHead>Price</TableHead>
      <TableHead>Status</TableHead>
       <TableHead>Enrolled Students</TableHead>
      <TableHead className="text-right">Action</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
  {course.map((course)=>(
       <TableRow>
      <TableCell> 
   <Link to={`/admincourseDetail/${course._id}`}>
  <img
    src={course.courseThumnail}
    className="w-24 h-16 rounded-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-md"
    alt="Course Thumbnail"
  />
</Link>
</TableCell>
      <TableCell>{course.title}</TableCell>
      <TableCell>{course.coursePrice}</TableCell>
       <TableCell>{course.isPublished==true ?<Badge className='bg-green-300 text-green-600 px-3 rounded-4xl' >Published</Badge>:<Badge  className='bg-red-200 text-red-600 px-3 rounded-4xl'>Draft</Badge>}</TableCell>
          <TableCell >{course.enrolledStudents.length}</TableCell>
      <TableCell >
      <div className="justify-end flex items-center gap-4">
    <Link to={`/editcourse/${course._id}`}>
  <SquarePen className='text-green-500' />
</Link>

       <Dialog>
  <DialogTrigger>    <Delete className='text-red-500' /></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you absolutely sure?</DialogTitle>
      <DialogDescription>
        This action cannot be undone. This will permanently delete your course
        and remove your data from our database.
      </DialogDescription>
    </DialogHeader>
<DialogFooter>

  <Button onClick={() => deleteCourse(course._id)} className='bg-[#733AFF]' >Confirm</Button>
</DialogFooter>
  </DialogContent>
</Dialog>
    

      </div>

      </TableCell>
    </TableRow>
  ))}
  
  </TableBody>
</Table>
        </div>
      </SidebarProvider>
    </>
  )
}

export default AdminCourse