import { SidebarProvider } from '@/components/ui/sidebar'
import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AdminSidebar } from './Sidebar'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { getlectures } from '@/redux/lectureSlice'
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
import { Badge } from '@/components/ui/badge'
const CourseLectures = () => {
  
    const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
    const {courseid}=useParams()
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const { lectures}=useSelector((state)=>state.lecture)
   const getCourseLectures= async (params) => {
        try{
         const {data}=await axios.get(`${BACKEND_URL}/api/course/getlectures/${courseid}`,{
            withCredentials:true
         })
         if(data.success){
               dispatch(getlectures(data.lectures))
         }
         else{
            toast.error(data.message)
         }
        }
        catch(error){
            toast.error(error.message)
        }
    }
    const deleteLecture=async(id)=>{
        try{
        const { data } = await axios.delete(`${BACKEND_URL}/api/course/deletelecture`, {
      data: { _id: id },  // ✅ send _id in request body
      withCredentials: true
    });
    if (data.success) {
      toast.success("Course Deleted Successfully");
    }
        }
        catch(error){
            toast.error(error.message)
        }
    }
    useEffect(()=>{
        getCourseLectures()
    },[deleteLecture])
  return (
<SidebarProvider>
    <AdminSidebar />
    <div className='p-4 w-[100%]'>
    <div className='flex items-center justify-between'>
            <h2 className='text-2xl font-medium'>All Course Lectures</h2>
         <Button onClick={() => navigate(`/createlecture/${courseid}`)}>
  Create New Lecture
</Button>

    </div>

      <div className='w-[100%] p-4'>
                       <Table className='mt-3 w-[100%]'>
  <TableCaption>A list of all Lectures</TableCaption>
  <TableHeader>
    <TableRow>
   
           <TableHead>Title</TableHead>
      <TableHead>Preview Status</TableHead>

      <TableHead className="text-right">Action</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
  {lectures.map((lecture)=>(
       <TableRow>
  
      <TableCell>{lecture.lectureTitle}</TableCell>
    
       <TableCell>{lecture.isPreviewFree==true ?<Badge className='bg-green-300 text-green-600 px-3 rounded-4xl' >Free</Badge>:<Badge  className='bg-red-200 text-red-600 px-3 rounded-4xl'>Locked</Badge>}</TableCell>
     
      <TableCell >
      <div className="justify-end flex items-center gap-4">
    <Link to={`/editlecture/${lecture._id}`}>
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

  <Button onClick={() => deleteLecture(lecture._id)} >Confirm</Button>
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
 
    </div>
</SidebarProvider>

  )
}

export default CourseLectures