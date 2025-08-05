import CourseCard from '@/Component/CourseCard'
import { Checkbox } from '@/components/ui/checkbox'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import { getPublishCourse } from '@/redux/courseSlice'
// 🔹 Filter options
const courseCategories = [
  "Web Development", "Programming & Tech", "Database Development", "AI & ML",
  "Health Care", "Digital Marketing", "Logo Design", "UI/UX Design", "Cyber Security",
  "Cloud Computing", "Blockchain", "Game Development", "Mobile App Development",
  "DevOps", "Finance & Accounting", "E-Commerce", "Content Writing",
  "Video Editing", "Data Science", "Business Analytics"
]

const courseLevel = ["Beginner", "Intermediate", "Advanced"]

const Courses = () => {
     const BACKEND_URL= import.meta.env.VITE_BACKEND_URL
  const dispatch=useDispatch()
  const [courses, setCourses] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedLevels, setSelectedLevels] = useState([])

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

  // 🔹 Filter handlers
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    )
  }

  const handleLevelChange = (level) => {
    setSelectedLevels((prev) =>
      prev.includes(level)
        ? prev.filter((item) => item !== level)
        : [...prev, level]
    )
  }

  // 🔹 Filtered list of courses
  const filteredCourses = courses.filter((course) => {
    const categoryMatch =
      selectedCategories.length === 0 || selectedCategories.includes(course.category)

    const levelMatch =
      selectedLevels.length === 0 || selectedLevels.includes(course.courseLevel)

    return categoryMatch && levelMatch
  })

  return (
    <div className='min-h-screen p-4'>
      <h2 className='font-semibold text-2xl text-center mb-6'>Our Courses</h2>
      <p className="text-center text-gray-600 w-[50%] m-auto mb-6">
  Explore a wide range of curated courses across various categories and skill levels. Whether you're just starting out or looking to advance your career, we've got something for everyone.
</p>

      <div className='flex items-start gap-6'>
        {/* 🔹 Filter Sidebar */}
        <div className='w-[20%] space-y-6'>
          <div>
            <h2 className='font-semibold text-xl mb-2'>Category</h2>
            {courseCategories.map((category, index) => (
              <div key={index} className="flex items-center gap-2 mb-2">
                <Checkbox
                  id={`cat-${index}`}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={() => handleCategoryChange(category)}
                />
                <label htmlFor={`cat-${index}`} className="text-sm">{category}</label>
              </div>
            ))}
          </div>

          <div>
            <h2 className='font-semibold text-xl mb-2'>Course Level</h2>
            {courseLevel.map((level, index) => (
              <div key={index} className="flex items-center gap-2 mb-2">
                <Checkbox
                  id={`lvl-${index}`}
                  checked={selectedLevels.includes(level)}
                  onCheckedChange={() => handleLevelChange(level)}
                />
                <label htmlFor={`lvl-${index}`} className="text-sm">{level}</label>
              </div>
            ))}
          </div>
        </div>

        {/* 🔹 Course Cards */}
        <div className='w-[80%]'>
          {filteredCourses.length === 0 ? (
            <p className="text-center text-gray-500">No courses match the filters.</p>
          ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5'>
              {filteredCourses.map((item, index) => (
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
          )}
        </div>
      </div>
    </div>
  )
}

export default Courses
