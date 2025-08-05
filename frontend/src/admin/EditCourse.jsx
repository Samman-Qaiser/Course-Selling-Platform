import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { SidebarProvider } from '@/components/ui/sidebar'
import { AdminSidebar } from './Sidebar'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'react-toastify'
import axios from 'axios'
import { Loader2 } from 'lucide-react'
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useDispatch, useSelector } from 'react-redux';
import { Switch } from '@/components/ui/switch';

const courseCategories = [
  "Web Development",
  "Programming & Tech",
  "Database Development",
  "AI & ML",
  "Health Care",
  "Digital Marketing",
  "Logo Design",
  "UI/UX Design",
  "Cyber Security",
  "Cloud Computing",
  "Blockchain",
  "Game Development",
  "Mobile App Development",
  "DevOps",
  "Finance & Accounting",
  "E-Commerce",
  "Content Writing",
  "Video Editing",
  "Data Science",
  "Business Analytics"
];
const courseLevel = [
  "Beginner",
  "Intermediate",
  "Advanced",

  
];

const EditCourse = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
 const {id}=useParams()
  const {course}=useSelector((state)=>state.course)
  const selectedCourse = course?.find((item) => item._id === id);
   
  const navigate = useNavigate()
  const [title, setTitle] = useState(selectedCourse.title )
  const [category, setCategory] = useState(selectedCourse.category)
  const [level, setlevel] = useState(selectedCourse.courseLevel)
  const [subtitle,setsubtitle]=useState(selectedCourse.subtitle )
  const [description,setdescription]=useState(selectedCourse.description)
  const [isPublished,setisPublished]=useState(selectedCourse.isPublished)
  const [thumnail,sethumnail]=useState(selectedCourse.courseThumnail)
  const [price,setprice]=useState(selectedCourse.coursePrice)
  const [loading, setLoading] = useState(false)


  const handleSubmit = async (e) => {
    try {
      setLoading(true)
      e.preventDefault()
   const formData = new FormData();
formData.append('_id',id)
formData.append('title', title);
formData.append('category', category);
formData.append('subtitle', subtitle);
formData.append('courseLevel', level);
formData.append('coursePrice', price);
formData.append('isPublished', isPublished);
formData.append('description', description);

// If an image file is selected
if (thumnail) {
  formData.append('courseThumnail', thumnail); // field name must match multer's `.single('courseThumnail')`
}

      const { data } = await axios.post(`${BACKEND_URL}/api/course/update`,formData, {
        withCredentials: true
      })
      if (data.success) {
        toast.success('Course Updated Successfully')
        setTitle('')
        setCategory('')
        
      }
    } catch (error) {
    console.log('AXIOS ERROR:', error);

  const backendMessage =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    'Something went wrong';

  toast.error(`Error: ${backendMessage}`);
  console.error('Detailed response:', error?.response?.data);
    } finally {
      setLoading(false)
    }
  }

  return (
    <SidebarProvider>
      <AdminSidebar />
      <div className='p-4 w-full'>
      <div className='flex items-center justify-between'>
           <h2 className='text-2xl font-medium'>Update Course</h2>
           <div className='flex items-center gap-7'>
               <div className='flex items-center gap-1'>  <Switch checked={isPublished} onCheckedChange={setisPublished} />Publish</div>
               <Button onClick={()=>navigate(`/courselectures/${id}`)}>Update Lectures</Button>
           </div>
        
      </div>
    
        <form className='flex flex-col space-y-4 mt-7 w-full' onSubmit={handleSubmit}>
      
      
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <Input
              type='text'
              placeholder='Enter Course Title'
              value={title}
              className='w-[80%]'
              onChange={(e) => setTitle(e.target.value)}
            />
       

                <label className="block text-sm font-medium text-gray-700 mb-1">SubTitle</label>
            <Input
              type='text'
               className='w-[80%]'
              placeholder='Enter Course SubTitle'
              value={subtitle}
              onChange={(e) => setsubtitle(e.target.value)}
            />
   
          
             <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <Textarea
              type='text'
               className='w-[80%]'
              placeholder='Enter Course Description'
              value={description}
              onChange={(e) => setdescription(e.target.value)}
            />
            {/* <RichtextEditor /> */}
           <div className=' w-[80%] flex items-center gap-3'>
              <div className=" sm:w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <Select value={category} onValueChange={(value) => setCategory(value)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {courseCategories.map((cat, idx) => (
                  <SelectItem key={idx} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
           <div className=" sm:w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">Course Level</label>
            <Select value={level} onValueChange={(value) => setlevel(value)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a level" />
              </SelectTrigger>
              <SelectContent>
                {courseLevel.map((cat, idx) => (
                  <SelectItem key={idx} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
           <div className=" sm:w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
            <Input type='number' value={price} onChange={(e) => setprice(e.target.value)} />
         
          </div>
           </div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Thumnail</label>
             <Input type='file' className='w-[80%]' accept='image/*' onChange={(e)=>sethumnail(e.target.files[0])}/>
             <img src={thumnail}  className='w-56 h-28'/>
          {loading ? (
            <Button className='flex items-center gap-2 w-[140px]'>
              <Loader2 className="animate-spin" /> Please Wait
            </Button>
          ) : (
            <Button type='submit' className='w-[140px]'>Update Course</Button>
          )}
        </form>
      </div>
    </SidebarProvider>
  )
}

export default EditCourse
