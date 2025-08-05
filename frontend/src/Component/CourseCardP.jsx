import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Book, BookOpen } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
const CourseCardP = ({ image, title, price,description,lesson,category,level,courseid , instructor}) => {
     const navigate=useNavigate()
  return (
   <div className="relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border">
       <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-44 object-cover rounded-t-2xl"
        />
        <Badge className="absolute top-3 left-3 bg-blue-600 text-white">{level}</Badge>
      </div>
      <div className='mt-4 p-2'>
         {/* <Badge className='absolute top-7 left-5'>{level}</Badge> */}
         <Badge variant="secondary" className="text-xs">{category}</Badge>
      <h3 className="capitalize text-lg font-semibold text-gray-800">{title||"course title goes here"}</h3>
      <p className='line-clamp-2 text-[12px]'>{description}</p>
           <p className="text-xs text-gray-500">Instructor: <span className="font-medium text-gray-700">{ instructor}</span></p>
      <div className='flex items-center justify-between'>
             <p className=" font-medium mt-1">Rs. {price}</p>
                    <div className='text-gray-500 flex text-[14px] items-center gap-2'><BookOpen className='p-2 bg-[#733AFF] rounded-sm  text-white' size={32}/>{lesson} Lessons</div>
      
    
      </div>
      <Button className='m-auto bg-[#733AFF] block mt-7 w-[100%]' onClick={()=>navigate(`/studentlearning/${courseid}`)}>Contine Learning</Button>
      </div>
     
  
    </div>
  )
}

export default CourseCardP