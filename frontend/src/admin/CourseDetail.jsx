import { SidebarProvider } from '@/components/ui/sidebar'
import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { AdminSidebar } from './Sidebar'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { getlectures } from '@/redux/lectureSlice'
import { Lock, Unlock } from 'lucide-react';



const CourseDetail = () => {
    const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
     const {courseid}=useParams()
    const dispatch=useDispatch()
    const { lectures}=useSelector((state)=>state.lecture)
    const { course}=useSelector((state)=>state.course)
    const selectedCourse = course?.find((item) => item._id === courseid);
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
    useEffect(()=>{
     getCourseLectures()
    },[])
  return (
  <SidebarProvider>
    <AdminSidebar />
  <div className="p-6 max-w-6xl mx-auto space-y-10">
  {/* Course Thumbnail */}
  <div className="rounded-2xl overflow-hidden shadow-lg">
    <img
      className="w-full h-64 object-cover"
      src={selectedCourse.courseThumnail}
      alt="Course Thumbnail"
    />
  </div>

  {/* Course Info */}
  <div className="space-y-6">
    <h1 className="text-4xl font-bold text-gray-900">{selectedCourse.title}</h1>
    <h2 className="text-xl text-gray-600">{selectedCourse.subtitle}</h2>

    <div className="flex flex-wrap items-center gap-3 mt-4">
      <span className="inline-block bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full font-medium">
        {selectedCourse.category}
      </span>
      <span className="inline-block bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full font-medium">
        Level: {selectedCourse.courseLevel}
      </span>
      <span className="inline-block bg-purple-100 text-purple-700 text-sm px-3 py-1 rounded-full font-medium">
        Price: ${selectedCourse.coursePrice}
      </span>
    </div>

    <div>
      <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Course Description</h3>
      <p className="text-gray-700 leading-relaxed">{selectedCourse.description}</p>
    </div>
  </div>

  {/* Lectures Section */}
  <div>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">Lectures</h2>

    {lectures.length > 0 ? (
      <div className="space-y-4">
        {lectures.map((lecture, index) => (
          <div
            key={lecture._id || index}
            className="border flex items-center justify-between w-[100%] border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition bg-white"
          > 
          <div className='w-[60%]'>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {lecture.lectureTitle}
            </h3>

           

            <div className="text-sm flex gap-2 items-center mb-2">
            <span
  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
    lecture.isPreviewFree
      ? 'bg-emerald-100 text-emerald-700'
      : 'bg-gray-100 text-gray-500'
  }`}
>
  {lecture.isPreviewFree ? (
    <>
      <Unlock className="w-3 h-3" /> Free Preview
    </>
  ) : (
    <>
      <Lock className="w-3 h-3" /> Locked
    </>
  )}
</span>

            </div>
             {lecture.description && (
              <p className="text-sm text-gray-600 mb-2">{lecture.description}</p>
            )}
          </div>
          
          <div>
                {lecture.videoUrl && (
              <video
                src={lecture.videoUrl}
                controls
                className="mt-2 w-full h-50 rounded-lg border"
              />
            )}
          </div>
        
          </div>
        ))}
      </div>
    ) : (
      <div className="text-center py-16 text-gray-500 text-lg italic">
        No lectures available.
      </div>
    )}
  </div>
</div>


  </SidebarProvider>
  )
}

export default CourseDetail