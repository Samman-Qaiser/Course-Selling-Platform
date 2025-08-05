import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { SidebarProvider } from '@/components/ui/sidebar'
import { AdminSidebar } from './Sidebar'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'react-toastify'
import axios from 'axios'
import { Loader2 } from 'lucide-react'
import { Switch } from "../components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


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

const CreateCourse = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const navigate = useNavigate()
  const [courseid,setcourseId]=useState('')
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [level, setlevel] = useState('')
  const [subtitle,setsubtitle]=useState('')
  const [description,setdescription]=useState('')
  const [isPublished,setisPublished]=useState(false)
  const [thumnail,sethumnail]=useState(null)
  const [price,setprice]=useState(0)
  const [loading, setLoading] = useState(false)
  const [coureseAdded,setcourseAdded]=useState(false)
  console.log(thumnail)
  const handleSubmit = async (e) => {
    try {
      setLoading(true)
      e.preventDefault()
   const formData = new FormData();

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

      const { data } = await axios.post(`${BACKEND_URL}/api/course/create`,formData, {
        withCredentials: true
      })
      if (data.success) {
        toast.success('Course created Successfully')
        setcourseId(data.course._id)
        coureseAdded(true)
       // navigate(`/createlecture/${data.course._id}`)
 
      }
    } catch (error) {
      toast.error(error.message)
      console.log('error',error)
        console.log(error.response?.data);
    } finally {
      setLoading(false)
    }
  }

  return (
    <SidebarProvider>
      <AdminSidebar />
      <div className='p-4 w-full'>
     <div className='flex items-center justify-between'>
           <h2 className='text-2xl font-medium'>Create Course</h2>
           <div className='flex items-center gap-7'>
               <div className='flex items-center gap-1'>  <Switch checked={isPublished} onCheckedChange={setisPublished} />Publish</div>
               <Button onClick={()=>navigate(`/createlecture/${courseid}`)} className='bg-[#733AFF]'  disabled={!coureseAdded}>Create Lectures</Button>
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
              required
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
            <Select value={category} onValueChange={(value) => setCategory(value)} required>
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
           
          {loading ? (
            <Button className='flex items-center gap-2 w-[140px]'>
              <Loader2 className="animate-spin" /> Please Wait
            </Button>
          ) : (
            <div>
                 <Button  type='submit' className='w-[140px] bg-[#733AFF]'>Add Course</Button>
              <Button type='submit' className='w-[140px]' variant='outline' onClick={()=>navigate('/admincourse')}>Back</Button>
            </div>
         
          )}
        </form>
      </div>
    </SidebarProvider>
  )
}

export default CreateCourse
