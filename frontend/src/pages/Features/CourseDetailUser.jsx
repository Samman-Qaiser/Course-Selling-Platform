import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useSelector } from 'react-redux'
import { BookOpen, DollarSign, Loader2, Lock, Star, Unlock } from 'lucide-react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

import { MdMoney } from 'react-icons/md'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
const CourseDetailUser = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const { courseid } = useParams()
  const { publishcourse } = useSelector((state) => state.course)
  const { isLogin } = useSelector((state) => state.auth)
  const [loading, setLoading] = useState(false)
  const selectedCourse = publishcourse?.find((item) => item._id === courseid)
  const [openIndex, setOpenIndex] = useState(null)
  const { user } = useSelector((state) => state.auth);
  const isEnrolled = selectedCourse?.enrolledStudents?.includes(user?._id);
  const navigate = useNavigate()
  const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }
  const [lectures, setLectures] = useState([])


  const getCourseLectures = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_URL}/api/course/getlectures/${courseid}`, {
        withCredentials: true
      })
      if (data.success) {
        setLectures(data.lectures)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
  const enrollCourse = async () => {
    try {
      const { data } = await axios.post(`http://localhost:5000/api/course/enrollcourse`, {
        courseid: courseid,  // or just `courseid` if variable name matches

      }, {
        withCredentials: true
      })
      if (data.success) {
        toast.success(data.message)
      }
    }
    catch (error) {
      toast.error(error.message)
      console.log(error)
    }
  }
  const handleEnroll = async () => {
    try {

      setLoading(true)
      const { data } = await axios.post(`${BACKEND_URL}/api/course/create-checkout-session`, {
        courseid,

      }, { withCredentials: true });

      if (data.url) {
        window.location.href = data.url; // redirect to Stripe checkout
      }
    }
    catch (error) {
      toast.error(error.message)
    }
    finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    getCourseLectures()

  }, [])

  return (
    <div className='p-11 bg-[#F1F1F1] min-h-screen space-y-4'>
      <h1 className='text-center text-2xl capitalize font-bold p-7 w-[70%] m-auto'>Embark your learning journey with our course <span className='text-[#733AFF]'>{selectedCourse?.title}</span> by Our great instructor <span className='text-[#733AFF]'> {selectedCourse?.creator[0].name}</span>
      </h1>
      <div className='bg-[#FFFFFF] rounded-lg p-7 flex items-center justify-between'>
        <img src={selectedCourse?.courseThumnail} className='h-60 rounded-md w-[40%]' />
        <div className='w-[50%]'>
          <Badge className='bg-[#733AFF] mb-2 mr-2'>{selectedCourse?.category}</Badge>
          <Badge className='bg-[#733AFF] mb-2'>{selectedCourse?.courseLevel}</Badge>
          <h3 className='font-semibold text-xl'>{selectedCourse?.title}</h3>
          <h4 className='text-gray-500 text-[14px]'>{selectedCourse?.subtitle}</h4>
          <p className='line-clamp-2'>{selectedCourse?.description}</p>
          <div className='flex items-center justify-between py-6'>
            <div className='text-gray-500 flex text-[14px] items-center gap-2'><BookOpen className='p-2 bg-[#733AFF] rounded-sm  text-white' size={32} />{selectedCourse?.Lectures.length} Lessons</div>
            <div className='text-gray-500 flex text-[14px] items-center gap-2'><Star className='p-2 bg-[#733AFF] rounded-sm  text-white' size={32} />4.3 Rating</div>
            <div className='text-gray-500 flex text-[14px] items-center gap-2'><DollarSign className='p-2 bg-[#733AFF] rounded-sm  text-white' size={32} />{selectedCourse?.coursePrice}/-Rs</div>

          </div>
          {isEnrolled ? (
            <Button
              className="bg-lime-400 text-black m-auto flex w-[50%]"
              onClick={() => navigate(`/studentlearning/${selectedCourse._id}`)}
            >
              Continue Learning
            </Button>
          ) : !loading ? (
            <Button
              className="bg-[#733AFF] m-auto flex w-[50%]"
              onClick={handleEnroll}
            >
              Enroll Course Now
            </Button>
          ) : (
            <Button className="bg-[#733AFF] m-auto flex w-[50%]" disabled>
              <Loader2 className="animate-spin mr-2" />
              Please Wait
            </Button>
          )}


        </div>
      </div>
      <h2 className=' text-lg capitalize font-bold '>Course outline</h2>
      <div className='  flex  justify-between w-[100%]'>
        <div className='bg-[#FFFFFF] p-4 rounded-lg w-[65%]'>
          {lectures.map((item, index) => (
            <div
              key={item._id || index}
              className='border-b border-gray-300 p-4 text-[15px] text-gray-500'
            >
              <div className='flex items-center justify-between cursor-pointer' onClick={() => item.isPreviewFree && toggleDropdown(index)}>
                <p>{item?.lectureTitle}</p>
                {item.isPreviewFree ? (
                  <Badge className='bg-emerald-100 text-emerald-700 flex items-center gap-1'>
                    <Unlock className="w-3 h-3" /> Free Preview
                    {openIndex === index ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
                  </Badge>
                ) : (
                  <Badge className='bg-gray-100 text-gray-500 flex items-center gap-1'>
                    <Lock className="w-3 h-3" /> Locked
                  </Badge>
                )}
              </div>

              {/* Dropdown Section */}
              {openIndex === index && item?.isPreviewFree && (
                <div className='mt-4 px-2'>
                  <p className='text-gray-700 mb-2'>{item.description || "No description provided."}</p>
                  {item?.videoUrl ? (
                    <video
                      className='w-full h-64 rounded-lg border'
                      controls
                      src={item?.videoUrl}
                    />
                  ) : (
                    <p className='text-sm italic text-red-400'>Video not available.</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className='bg-[#FFFFFF] p-5 rounded-lg w-[30%]'>
          <h2 className='font-medium'>Instructor </h2>
          <Avatar className='mt-5 m-auto w-40 h-40'>
            <AvatarImage src={selectedCourse?.creator[0].imageUrl} />
            <AvatarFallback>{selectedCourse?.creator[0].name}</AvatarFallback>

          </Avatar>
          <h2 className='text-center font-medium mt-1'>{selectedCourse?.creator[0].name}</h2>
          <p className='text-gray-500 text-[14px] text-center'>Guiding you through this course is John, an experienced instructor dedicated to practical, hands-on learning.
          </p>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailUser
