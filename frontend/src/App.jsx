import './App.css'
import { Button } from './components/ui/button.jsx'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Auth from './pages/Auth/Auth.jsx'
import Navbar from './Component/Navbar.jsx'
import Home from '../src/pages/Features/Home.jsx'
import Courses from './pages/Features/Courses.jsx'
import Footer from './Component/Footer.jsx'
import { ToastContainer } from 'react-toastify'
import Profile from './pages/Features/Profile'
import Dashboard from './admin/Dashboard'
import AdminCourse from './admin/Course'
import { useSelector } from 'react-redux'

import { useEffect } from 'react'
import CreateCourse from './admin/CreateCourse'
import EditCourse from './admin/EditCourse'
import CreateLecture from './admin/CreateLecture'
import CourseLectures from './admin/CourseLectures'
import EditLecture from './admin/EditLecture'
import CourseDetail from './admin/CourseDetail'
import CourseDetailUser from './pages/Features/CourseDetailUser'
import ProtectedRoute from './Protectedroute'
import StudentLearning from './pages/Features/StudentLearning'
import PaymentSuccess from './pages/Features/PaymentSucces'
import ForgotPassword from './pages/Auth/ForgotPassword'
import Otp from './pages/Auth/Otp'
import Email from './pages/Auth/Email'
import About from './pages/Features/About'

function WrapApp() {
  const { isLogin, user } = useSelector((state) => state.auth)
  const location = useLocation()

  // Define routes where footer should be hidden
// ✅ Only show footer on these routes
const showFooterRoutes = ['/', '/courses', '/auth', '/profile'];

const shouldShowFooter = showFooterRoutes.some((route) =>
  location.pathname === route
);

  return (
    <>
      <ToastContainer position="top-center" />
      <Navbar />
   

<Routes>
  <Route path='/' element={<Home />} />
  <Route path='/courses' element={<Courses />} />
  <Route path='/auth' element={<Auth />} />
  <Route path='/forgot' element={<ForgotPassword />}/>
  <Route path='/otp' element={<Otp />}/>
  <Route path='/email' element={<Email />}/> 
   <Route path='/about' element={<About />}/> 
  <Route
    path='/courseDetail/:courseid'
    element={
      <ProtectedRoute>
        <CourseDetailUser />
      </ProtectedRoute>
    }
  />

  <Route
    path='/profile'
    element={
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    }
  />

  <Route
    path='/admindashboard'
    element={
      <ProtectedRoute role="instructor">
        <Dashboard />
      </ProtectedRoute>
    }
  />

  <Route
    path='/admincourse'
    element={
      <ProtectedRoute role="instructor">
        <AdminCourse />
      </ProtectedRoute>
    }
  />

  <Route
    path='/createcourse'
    element={
      <ProtectedRoute role="instructor">
        <CreateCourse />
      </ProtectedRoute>
    }
  />

  <Route
    path='/editcourse/:id'
    element={
      <ProtectedRoute role="instructor">
        <EditCourse />
      </ProtectedRoute>
    }
  />

  <Route
    path='/createlecture/:courseid'
    element={
      <ProtectedRoute role="instructor">
        <CreateLecture />
      </ProtectedRoute>
    }
  />

  <Route
    path='/editlecture/:lectureid'
    element={
      <ProtectedRoute role="instructor">
        <EditLecture />
      </ProtectedRoute>
    }
  />

  <Route
    path='/courselectures/:courseid'
    element={
      <ProtectedRoute>
        <CourseLectures />
      </ProtectedRoute>
    }
  />

  <Route
    path='/coursedetail/:courseid'
    element={
      <ProtectedRoute>
        <CourseDetailUser />
      </ProtectedRoute>
    }
  />
   <Route
    path='/studentlearning/:courseid'
    element={
      <ProtectedRoute>
        <StudentLearning />
      </ProtectedRoute>
    }
  />

    <Route
    path='/admincourseDetail/:courseid'
    element={
      <ProtectedRoute>
        <CourseDetail />
      </ProtectedRoute>
    }
  />
  <Route path="/payment-success" element={<PaymentSuccess />} />
</Routes>



      {/* Conditionally render footer */}
      {shouldShowFooter && <Footer />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <WrapApp />
    </BrowserRouter>
  )
}
