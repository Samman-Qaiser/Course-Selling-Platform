import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useSelector } from 'react-redux'
import { PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const StudentLearning = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const { courseid } = useParams()
  const { publishcourse } = useSelector((state) => state.course)
  const { isLogin } = useSelector((state) => state.auth)
  const selectedCourse = publishcourse?.find((item) => item._id === courseid)

  const [lectures, setLectures] = useState([])
  const [selectedLecture, setSelectedLecture] = useState(null)

  const getCourseLectures = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_URL}/api/course/getlectures/${courseid}`, {
        withCredentials: true
      })
      if (data.success) {
        setLectures(data.lectures)
        setSelectedLecture(data.lectures[0]) // auto-select first lecture
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    getCourseLectures()
  }, [])

  return (
    <div className='w-full p-2'>
      <h1 className='text-center text-2xl capitalize font-bold p-7 w-[70%] m-auto'>
        Embark your learning journey with our course <span className='text-[#733AFF]'>{selectedCourse?.title}</span>
      </h1>

      <div className='flex justify-between gap-2 w-full'>
        {/* Left Video Area */}
        <div className='w-[65%] bg-white rounded-2xl p-7'>
          {selectedLecture ? (
            <>
              <h1 className='text-lg capitalize font-bold'>{selectedLecture.lectureTitle}</h1>
              <p className='mb-4 text-gray-600'>{selectedLecture.description}</p>
              <video
                controls
                src={selectedLecture.videoUrl}
                className='w-full rounded-xl'
              />
            </>
          ) : (
            <p>No lecture selected.</p>
          )}
        </div>

        {/* Right Lecture List */}
        <div className='w-[35%] bg-white rounded-2xl h-[60vh] overflow-y-scroll p-7'>
          {lectures.map((lecture, index) => (
            <div
              key={lecture._id}
              onClick={() => setSelectedLecture(lecture)}
              className={`flex items-center border-b border-gray-300 gap-2 p-2 cursor-pointer hover:shadow-lg ${
                selectedLecture?._id === lecture._id ? 'bg-gray-100' : ''
              }`}
            >
              <PlayCircle className='text-[#733AFF]' />
              <h2 className='text-sm font-medium'>{lecture.lectureTitle}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StudentLearning
