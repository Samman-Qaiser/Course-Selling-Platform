import React from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

const MissionSection = () => {
  return (
    <section className=" py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Left - Image */}
        <div className="relative w-full md:w-1/2">
          <div className="rounded-[20px] overflow-hidden border-[#733AFF] border-4  p-2 relative">
            <img
              src="https://i.pinimg.com/736x/47/38/6c/47386cc6981f75d199cf3ab716def9b7.jpg" // use your own image if needed
              alt="Student learning"
              className="rounded-xl object-contain w-full h-[70vh]"
            />
            {/* Decorative blob */}
            <div className="absolute top-[-40px] left-[-70px] w-60 h-60 bg-lime-400 rounded-full z-10" />
          </div>
        </div>

        {/* Right - Text */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Our <span className="text-lime-400">Mission</span> Behind This Platform
          </h2>
          <p className="text-gray-600">
            Our mission is to make quality education accessible, empowering learners to grow,
            explore, and achieve their goals.
          </p>

          <div className="flex items-center gap-3">
            <Star className="text-green-400 w-6 h-6" />
            <Star className="text-yellow-400 w-4 h-4" />
          </div>

          <div className="text-left space-y-2 mt-6">
            <h3 className="text-2xl font-semibold text-gray-800">
              Make Class Material Instantly Studible at Your Pace
            </h3>
            <p className="text-gray-600">
              Turn your slides, videos, and notes into flashcard sets, practice tests, and study guides.
            </p>
          </div>

          <Link to="/courses">
            <button className="mt-4 px-6 py-2 rounded-full border border-gray-900 hover:bg-gray-900 hover:text-white transition">
              View All Courses
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default MissionSection
