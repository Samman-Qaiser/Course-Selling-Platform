import React from 'react'
import { GraduationCap } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const InstructorSection = () => {
  return (
    <section className="px-3 py-16 ">
      <div className="max-w-7xl mx-auto bg-lime-400 rounded-2xl space-y-10 p-8 flex flex-col justify-between items-center">
        
        {/* Header */}
        <div className="flex items-center space-x-3">
          <GraduationCap className="text-blue-600" size={55} />
          <span className="text-3xl font-semibold text-gray-800">EduMaster</span>
        </div>

        {/* Main Heading */}
        <div className="text-center text-5xl md:text-7xl font-medium leading-snug w-[90%]">
          Instructors from around the world teach
          <span className="inline-flex items-center mx-4">
            <div className="flex -space-x-3">
              <Avatar className="w-12 h-12 border-4 border-white">
                <AvatarImage src="https://i.pinimg.com/736x/8d/95/03/8d9503a77e4c21ebf0ced6c252819a0e.jpg" alt="Instructor 1" />
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
              <Avatar className="w-12 h-12 border-4 border-white">
                <AvatarImage src="https://i.pinimg.com/736x/cf/d4/13/cfd413c84851920d5dbc820610176e41.jpg" alt="Instructor 2" />
                <AvatarFallback>CD</AvatarFallback>
              </Avatar>
               <Avatar className="w-12 h-12 border-4 border-white">
                <AvatarImage src="https://i.pinimg.com/736x/8d/95/03/8d9503a77e4c21ebf0ced6c252819a0e.jpg" alt="Instructor 1" />
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
            </div>
            <span className="ml-4 text-4xl font-bold text-purple-700">+</span>
          </span>
          millions of learners on EduMaster
        </div>

        {/* Subtext */}
        <p className="text-center text-gray-700 text-lg">
          We provide the tools and skills to teach what you love.
        </p>

      </div>
    </section>
  )
}

export default InstructorSection
