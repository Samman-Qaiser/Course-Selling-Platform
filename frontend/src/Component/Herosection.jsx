import React from 'react'
import { ArrowRight,DollarSign } from 'lucide-react'
import img from '/student.jpeg'
import { Link } from 'react-router-dom'
const Herosection = () => {
  return (
    <section className="px-3 py-16">
      <div className="max-w-7xl rounded-2xl p-8 bg-[#733AFF] mx-auto flex flex-col md:flex-row items-center justify-between">
        {/* Left: Text Content */}
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Unlock Your Potential with Expert-Led Online Courses
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            Learn from industry professionals. Master new skills. Build your future.
          </p>
          <div className="mt-6 flex space-x-4">
            <Link
            to="/courses"
              className="bg-white text-[#733AFF] px-6 py-3 rounded-lg font-medium hover:bg-blue-300 transition flex items-center gap-2"
            >
              Explore Courses   <ArrowRight className="p-1 text-white rounded-full bg-lime-400 " size={32} />
            </Link>
            <a
              href="#"
              className="px-6 flex gap-2 items-center justify-between py-3 bg-lime-400 rounded-lg border border-gray-300 text-zinc-900 hover:border-gray-500 transition"
            >
           <ArrowRight className="p-1 text-white rounded-full bg-[#733AFF] " size={32} />

              Join Now
            </a>
          
          </div>
            <div className='flex items-center  gap-11 py-3 mt-11'>
              <p className='text-5xl font-semibold  border-r-1 p-7 border-gray-200 leading-6 text-white'>10M<br/>
              <span className='text-[15px] font-normal'>Customers</span>
              </p>
                <p className='text-5xl font-semibold leading-6   text-white'>25k
                 <br/>
              <span className='text-[15px] font-normal'>Courses</span></p>
               
                  <p className='text-5xl font-semibold border-l-1 p-7 border-gray-200 leading-6 text-white'>10+
                    <br/>
              <span className='text-[15px] font-normal'>Years of Experince</span></p>
                
            </div>
        </div>

        {/* Right: Illustration (Optional) */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src={img}
            alt="Online learning"
            className="w-full max-w-md"
          />
        </div>
      </div>
    </section>
  )
}

export default Herosection
