import { BookOpen, NetworkIcon, User2Icon, VideoIcon } from 'lucide-react';
import React from 'react';
import { FaChalkboardTeacher, FaUsers, FaUserTie } from 'react-icons/fa';
import { SiGoogleclassroom } from 'react-icons/si';

const About = () => {
  return (
    <div className="px-6 py-16 bg-gray-50 text-gray-800 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Top Section */}
        <div className="space-y-3">
          <h3 className="text-sm text-[#733AFF] font-semibold uppercase tracking-wide">Why Choose Us</h3>
          <div className='flex items-center justify-between'>
              <h1 className="text-4xl font-bold">
            Why Learners <span className="underline decoration-[#733AFF] decoration-2">Trust Us</span> to Achieve Their Goals
          </h1>
          <p className="text-gray-500 text-lg">
            We stand out with unmatched expertise, personalized guidance, and measurable success.
          </p>
          </div>
        
        </div>

        {/* Stats Section */}
        <div className='flex gap-2'>
           <div className=" space-y-6 text-center ">
          <div className="bg-blue-100 p-6 rounded-xl">
            <FaChalkboardTeacher className="text-3xl mx-auto mb-2 text-blue-600" />
            <h2 className="text-3xl font-bold">10+</h2>
            <p className="text-sm text-gray-600">Years of Industry Experience</p>
          </div>
          <div className="bg-pink-100 p-6 rounded-xl">
            <FaUsers className="text-3xl mx-auto mb-2 text-pink-600" />
            <h2 className="text-3xl font-bold">5,000+</h2>
            <p className="text-sm text-gray-600">Students Empowered Worldwide</p>
          </div>
          <div className="bg-yellow-100 p-6 rounded-xl">
            <FaUserTie className="text-3xl mx-auto mb-2 text-yellow-600" />
            <h2 className="text-3xl font-bold">50+</h2>
            <p className="text-sm text-gray-600">Expert Mentors</p>
          </div>
        </div>

        {/* What Makes Us Special Section */}
        <div className=" bg-purple-100 p-10 rounded-2xl">
          <h2 className="text-2xl font-bold text-center text-[#733AFF] mb-10">What Makes Us Special?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white space-y-3 h-[30vh] p-6 rounded-xl shadow-md">
            <BookOpen className='text-[#733AFF]'/>
              <h3 className="font-semibold  text-lg mb-1 text-[#733AFF]"> Customized Learning</h3>
              <p className="text-gray-600 text-sm">Tailored programs that adapt to your goals and pace.</p>
            </div>
            <div className="bg-white space-y-3 h-[30vh] p-6 rounded-xl shadow-md">
            <VideoIcon className='text-[#733AFF]' />
              <h3 className="font-semibold text-lg mb-1 text-[#733AFF]"> Live & Recorded Classes</h3>
              <p className="text-gray-600 text-sm">Engage in live discussions or learn at your convenience.</p>
            </div>
            <div className="bg-white space-y-3 p-6 h-[30vh] rounded-xl shadow-md">
                <User2Icon className='text-[#733AFF]'/>
              <h3 className="font-semibold  text-lg mb-1 text-[#733AFF]"> Experienced Mentors</h3>
              <p className="text-gray-600 text-sm">Learn from industry leaders with a track record of success.</p>
            </div>
            <div className="bg-white space-y-3 h-[30vh] p-6 rounded-xl shadow-md">
            <NetworkIcon className='text-[#733AFF]'/>
              <h3 className="font-semibold text-lg mb-1 text-[#733AFF]"> Global Community</h3>
              <p className="text-gray-600 text-sm">Be part of a supportive network of learners worldwide.</p>
            </div>
          </div>
        </div>
        </div>
       

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-gray-500">
            Join thousands of learners leveling up their skills with our platform. Your journey begins here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
