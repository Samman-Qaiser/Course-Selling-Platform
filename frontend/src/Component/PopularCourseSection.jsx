import React from 'react'
import { ArrowUpRight } from 'lucide-react'

const PopularCoursesSection = () => {
  return (
    <section className="py-16 px-4 md:px-12 ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Left: Skill unlock + Stats */}
        <div className="space-y-6">
          {/* Green Box */}
          <div className="bg-lime-400 p-6 rounded-2xl">
            <h3 className="text-lg font-semibold text-gray-800">
              Unlock New Skills <br /> for your learning
            </h3>
            <button className="mt-4 px-4 py-1.5 border border-black rounded-full hover:bg-black hover:text-white transition">
              More Details
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-100 p-6 rounded-xl text-center">
              <p className="text-2xl font-bold">+120</p>
              <p className="text-sm text-gray-600 mt-1">Online courses for your learning</p>
            </div>
            <div className="bg-black text-white p-6 rounded-xl text-center">
              <p className="text-2xl font-bold">+22k</p>
              <p className="text-sm mt-1">Students trusted our platform</p>
            </div>
          </div>
        </div>

        {/* Right: Popular Courses */}
        <div className="col-span-2 bg-[#733AFF] text-white rounded-2xl p-8 flex flex-col justify-between">
          {/* Tags */}
          <div className="flex flex-wrap gap-3 mb-6">
            {[
              'Product Design', 'Marketing', 'SMM', 'UX',
              'Develop', 'SEO', 'UI Design',
              'Branding', '3d Design', 'Illustrations'
            ].map((tag, i) => (
              <span
                key={i}
                className={`px-4 py-1.5 text-sm rounded-full border border-black ${
                  tag === 'Product Design' ? 'bg-black text-white' : ''
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title & Desc */}
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-bold  mb-2">Popular Courses</h2>
              <hr className="border-t-2 border-gray-400 w-24 mb-4" />
              <p className=" max-w-lg">
                Our platform features top-notch courses across various domains. Crafted by leading experts, these programs ensure you receive high-quality and up-to-date knowledge for your success.
              </p>
            </div>

            {/* Arrow */}
            <div className="self-end">
              <ArrowUpRight className="w-10 h-10 text-black" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PopularCoursesSection
