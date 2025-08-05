import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '@/components/ui/button'; // Replace with normal button if not using shadcn/ui
import { MdWavingHand } from "react-icons/md";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog"
import axios from 'axios';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from 'react-toastify';
import { Loader2 } from 'lucide-react';
import { getUser } from '../../function/getUser';
import CourseCard from '@/Component/CourseCard';
import { getStudentCourse } from '@/redux/courseSlice';
import CourseCardP from '@/Component/CourseCardP';
const Profile = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const { user } = useSelector((state) => state.auth);
  const [email, setEmail] = useState(user?.email || '');
  const [name, setname] = useState(user?.name || '');
  const [file, setFile] = useState()
  const [courses,setCourses]=useState()
  const {studentcourse}=useSelector((state)=>state.course)
     const [loading,setLoading]=useState(false)
     const {getUserData}=getUser()
     const dispatch=useDispatch()
  const handleSubmit = async (e) => {
    try {
      e.preventDefault()
      setLoading(true)
      const formData = new FormData()
      formData.append("name", name)
      formData.append("email", email)
      if (file) {
        formData.append("image", file); // 'image' should match your multer .single('image')
      }
      const { data } = await axios.patch(`${BACKEND_URL}/api/user/editprofile`, formData, {
        withCredentials: true,
      }
      );
      if (data.success) {
       await getUserData(true)
        toast.success(data.message)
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
  }
  const getStudentCourses=async(e)=>{
    try{
     const {data}=await axios.get(`${BACKEND_URL}/api/user/studentcourse`,{
      withCredentials:true
     })
     if(data.success){
      dispatch(getStudentCourse(data.courses))
         setCourses(data.courses)
     }
    }
    catch(error){
      toast.error(error.message)
    }
  }
  useEffect(()=>{
  getStudentCourses()
  console.log('student courses',courses)
  },[])
  return (
    <div className="min-h-screen overflow-x-hidden  bg-gray-50   px-4">

      <div className="bg-white shadow-lg  flex items-center gap-7  rounded-2xl p-8 w-[90%]">
        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-blue-500 shadow">
          <img
            src={user?.imageUrl || '/image.webp'}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col ">

          <h2 className="text-2xl flex items-center gap-2 font-semibold text-blue-500 mt-4">
            <MdWavingHand className='text-yellow-400' />
            Welcome ,  {user?.name || 'User'}
          </h2>
          <h2 className="font-semibold text-gray-800 mt-4">
            {user?.name || 'User'}
          </h2>
          <p className="font-semibold">Email:<span className='text-gray-500 font-normal'>{user?.email || 'example@gmail.com'}</span></p>
          <p className="font-semibold"> Role: <span className='text-gray-500 font-normal' >{user?.role || 'student'}</span></p>
          <div className="mt-6  space-y-4">


            <Dialog>
              <form >
                <DialogTrigger asChild>
                  <Button variant="outline">Edit Profile</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Edit profile</DialogTitle>
                    <DialogDescription>
                      Make changes to your profile here. Click save when you&apos;re
                      done.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4">
                    <div className="grid gap-3">
                      <Label htmlFor="name-1">Name</Label>
                      <Input value={name} onChange={(e) => setname(e.target.value)} />
                    </div>
                    <div className="grid gap-3">
                      <Label htmlFor="username-1">Email</Label>
                      <Input value={email} onChange={(e) => setEmail(e.target.value)} />
                      <Label htmlFor="username-1">Upload Image</Label>
                      <input type='file' accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    {loading ? <Button><Loader2 className='animate-spin'/>Please Wait</Button>:
                    <Button onClick={handleSubmit}>Save changes</Button>
                    }
                  </DialogFooter>
                </DialogContent>
              </form>
            </Dialog>


          </div>
        </div>
      </div>
      <h1 className='text-center text-2xl capitalize font-bold p-7 w-[70%] m-auto'>Contine Learning</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 p-6'>
               {studentcourse?.map((item, index) => (
                <CourseCardP
                  key={index}
                  title={item.title}
                  image={item.courseThumnail}
                  price={item.coursePrice}
                  category={item.category}
                  level={item.courseLevel}
                  lesson={item.Lectures?.length || 0}
                  description={item.description}
                  courseid={item._id}
                  instructor={item.creator[0].name}
                />
              ))}
            
      </div>
    </div>
  );
};

export default Profile;
