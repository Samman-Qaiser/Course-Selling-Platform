import React, { useState } from 'react'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AdminSidebar } from './Sidebar'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'react-toastify'
import axios from 'axios'
import { Loader2 } from 'lucide-react'
import { Switch } from "../components/ui/switch"
import { useNavigate, useParams } from 'react-router-dom'
import { Textarea } from '@/components/ui/textarea'
const CreateLecture = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const { courseid } = useParams()
  const [lectureTitle, setLectureTitle] = useState('')
  const [description, setdescription] = useState('')
  const [isPreviewFree, setPreviewFree] = useState(false)
  const [video, setVideo] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate=useNavigate()
  const handleSubmit = async (e) => {
    try {
      setLoading(true)
      e.preventDefault()
      const formData = new FormData();
      formData.append('lectureTitle', lectureTitle);
      formData.append('isPreviewFree', isPreviewFree);
      formData.append('description', description)

      if (video) {
        formData.append('lectureVideo', video); // field name must match multer's `.single('courseThumnail')`
      }
      const { data } = await axios.post(`${BACKEND_URL}/api/course/createlecture/${courseid}`, formData, {
        withCredentials: true
      })
      if (data.success) {
        toast.success('Lecture created Successfully')


      }
    } catch (error) {
      // Log full error for debugging
      console.log('error', error);
      console.log('Server response:', error.response?.data);

      // Extract error message from server response
      const errorMessage =
        error.response?.data?.message || error.response?.data?.error || error.message;

      // Show toast with the best available message
      toast.error(errorMessage);
    }
    finally {
      setLoading(false)
    }
  }

  return (

    <SidebarProvider>
      <AdminSidebar />
      <div className='p-4 w-full'>
        <h2 className='text-2xl font-medium'>Create Lecture</h2>
        <form className='flex flex-col space-y-4 mt-7 w-full' >

          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <Input
            type='text'
            placeholder='Enter Course Title'
            value={lectureTitle}
            className='w-[80%]'
            onChange={(e) => setLectureTitle(e.target.value)}
          />
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <Textarea
            type='text'
            placeholder='Enter Course Title'
            value={description}
            className='w-[80%]'
            onChange={(e) => setdescription(e.target.value)}
          />
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload Video</label>
          <Input type='file' className='w-[80%]' accept='video/*' onChange={(e) => setVideo(e.target.files[0])} />
          <div className='flex items-center gap-1'>  <Switch checked={isPreviewFree} onCheckedChange={setPreviewFree} />Free Preview</div>
          {loading ? (
            <Button className='flex items-center gap-2 w-[140px]'>
              <Loader2 className="animate-spin" /> Please Wait
            </Button>
          ) : (
            <div className='space-x-3'>
              <Button type='submit' className='w-[140px]' onClick={handleSubmit}>Add Lecture</Button>
              <Button variant='outline' onClick={() => navigate(`/courselectures/${courseid}`)}>
                Back
              </Button>

            </div>

          )}
        </form>
      </div>
    </SidebarProvider>
  )
}

export default CreateLecture