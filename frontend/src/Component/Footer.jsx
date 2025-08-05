import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer class="bg-white ">
        <h1 className='text-center text-5xl md:text-9xl font-extrabold p-7 text-black'>GET IN <span className='text-[#733AFF]'>
          TOUCH
        </span></h1>
  <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
    
  
    <div>
      <h2 class="text-xl font-semibold  mb-4">EduMaster</h2>
      <p class="text-sm">Empowering your digital presence. Let's build something great together.</p>
    </div>


    <div>
      <h3 class="text-lg font-semibold  mb-3">Quick Links</h3>
      <ul class="space-y-2 text-sm">
        <li><a href="/" class="hover:text-white transition">Home</a></li>
        <li><a href="/about" class="hover:text- transition">About Us</a></li>
        <li><a href="/contact" class="hover:text-[#733AFF] transition">Contact</a></li>
        <li><a href="/faq" class="hover:text-white transition">FAQs</a></li>
      </ul>
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-3">Support</h3>
      <ul class="space-y-2 text-sm">
        <li><a href="/privacy" class="hover:text-[#733AFF] transition">Privacy Policy</a></li>
        <li><a href="/terms" class="hover:text-[#733AFF] transition">Terms & Conditions</a></li>
        <li><a href="/help" class="hover:text-[#733AFF] transition">Help Center</a></li>
      </ul>
    </div>


    <div>
      <h3 class="text-lg font-semibold  mb-3">Contact</h3>
      <p class="text-sm">Email: contact@yourbrand.com</p>
      <p class="text-sm mt-1">Phone: +123 456 7890</p>


      <div class="flex mt-4 space-x-4">
        <a href="#" class="text-gray-400 hover:text-[#733AFF] transition">
          <i class="fab fa-facebook-f"></i>
        </a>
        <a href="#" class="text-gray-400 hover:text-[#733AFF] transition">
          <i class="fab fa-twitter"></i>
        </a>
        <a href="#" class="text-gray-400 hover:text-[#733AFF] transition">
          <i class="fab fa-instagram"></i>
        </a>
        <a href="#" class="text-gray-400 hover:text-[#733AFF] transition">
          <i class="fab fa-linkedin-in"></i>
        </a>
      </div>
    </div>
  </div>


  <div class="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
    © 2025 YourBrand. All rights reserved by Samman Qaiser
  </div>
</footer>

    </div>
  )
}

export default Footer