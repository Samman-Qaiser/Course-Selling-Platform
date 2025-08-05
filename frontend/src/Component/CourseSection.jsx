import CourseCard from '@/Component/CourseCard'
import { Checkbox } from '@/components/ui/checkbox'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { getPublishCourse } from '@/redux/courseSlice'

const sampleCourses = [
  {
    image: 'https://images.unsplash.com/photo-1584697964154-04b5ae1f63a4?fit=crop&w=600&q=80',
    title: 'Web Development Bootcamp',
    price: 3999,
      description:'Amazing work on getting your first app on the Play Store! Would love to try it out — feel free to share the link!So proud to see fellow developers pushing boundaries! Congratulations on the launch — keep building!'
  },
  {
    image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?fit=crop&w=600&q=80',
    title: 'UI/UX Design Essentials',
    price: 2999,
      description:'Amazing work on getting your first app on the Play Store! Would love to try it out — feel free to share the link!So proud to see fellow developers pushing boundaries! Congratulations on the launch — keep building!'
  },
  {
    image: 'https://images.unsplash.com/photo-1581093588401-0cfb0e5eaf3b?fit=crop&w=600&q=80',
    title: 'Python for Beginners',
    price: 2499,
      description:'Amazing work on getting your first app on the Play Store! Would love to try it out — feel free to share the link!So proud to see fellow developers pushing boundaries! Congratulations on the launch — keep building!'
  },
  {
    image: 'https://images.unsplash.com/photo-1580894744401-76e45d46c4b8?fit=crop&w=600&q=80',
    title: 'Digital Marketing Mastery',
    price: 3499,
      description:'Amazing work on getting your first app on the Play Store! Would love to try it out — feel free to share the link!So proud to see fellow developers pushing boundaries! Congratulations on the launch — keep building!'
  },
  {
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?fit=crop&w=600&q=80',
    title: 'Data Science Crash Course',
    price: 4999,
    description:'Amazing work on getting your first app on the Play Store! Would love to try it out — feel free to share the link!So proud to see fellow developers pushing boundaries! Congratulations on the launch — keep building!'
  },
  {
    image: 'https://images.unsplash.com/photo-1590487980961-4bbfa239a0da?fit=crop&w=600&q=80',
    title: 'React JS Complete Guide',
    price: 3799,
      description:'Amazing work on getting your first app on the Play Store! Would love to try it out — feel free to share the link!So proud to see fellow developers pushing boundaries! Congratulations on the launch — keep building!'
  },
]

const CoursesSection = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
   const dispatch=useDispatch()
    const [courses, setCourses] = useState([])

  
    // 🔹 Fetch published courses
    const getAllPublishCourse = async () => {
      try {
        const { data } = await axios.get(`${BACKEND_URL}/api/course/publishcourse`)
        if (data.success) {
          setCourses(data.course)
     
          dispatch(getPublishCourse(data.course))
        }
      } catch (error) {
        toast.error(error.message)
      }
    }
  
    useEffect(() => {
      getAllPublishCourse()
           console.log('course',courses)
    }, [])
  return (
    <section className="py-16 ">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Our Popular Courses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {courses.slice(0, 6).map((item, index) => (
            <CourseCard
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
    </section>
  )
}

export default CoursesSection
