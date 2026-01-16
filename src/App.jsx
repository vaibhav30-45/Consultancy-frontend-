import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Home/Navbar";
import Hero from "./Components/Home/Hero";
import Universities from "./Components/Home/Universities";
import Courses from "./Components/Home/Courses";
import Footer from "./Components/Home/Footer";
import Signup from "./Components/Home/Login/Signup";
import Login from "./Components/Home/Login/Login";
import MainLayout from "./Layouts/MainLayout";
import AuthLayout from "./Layouts/AuthLayout";
import About from "./Components/Home/About/About"
import Contact from "./Components/Home/Contact/Contact"
import SuitableUniversities from "./Components/Home/Universities/SuitableUniversities";
import Service from "./Components/Home/Services/Services"
import Aboutt from "./Components/Home/About"
import Testimonials from "./Components/Home/Testimonials"
import FAQ from "./Components/Home/FAQ"
import Why from "./Components/Home/Why"
import Form from "./Components/Home/Form/Student"
import Recommendation from "./Components/Home/Recommendations/Recommendations";
// import AdminDashboard from "./Components/Admin/AdminDashboard";
import Student from "./Components/Home/Student-info/Student"
import "./App.css";
const Home = () => (
  <>
    <Hero />
     <Aboutt />
    <Universities />
    <Courses />
    <Why />
    <Testimonials />
    <FAQ />
    
   
  </>
);

function App() {
  return (
    <Routes>
      {/* Website pages */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/study-form" element={<Form />} />
        <Route path="/stududent-info" element={<Student/>} />
        <Route path="/recommendations" element={<Recommendation />} />
        <Route path="/about" element={<About />} />
         <Route path="/Service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/universities" element={<SuitableUniversities />} />
      </Route>

      {/* Auth pages */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/admin" element={<AdminDashboard />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
