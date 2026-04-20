import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/global.css";

import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppBtn from "./components/WhatsAppBtn";

// Home page sections
import Hero from "./components/Hero";
import FeaturesBanner from "./components/FeaturesBanner";
import Categories from "./components/Categories";
import Platform from "./components/Platform";
import Testimonials from "./components/Testimonials";
import CTABanner from "./components/CTABanner";
import AppDownload from "./components/AppDownload";
import Stats from "./components/Stats";
import AlumniCarousel from "./components/AlumniCarousel";
import Partners from "./components/Partners";
import NewsSection from "./components/NewsSection";

// Inner pages
import AboutPage from "./pages/AboutPage";
import ICANPage from "./pages/ICANPage";
import ATSPage from "./pages/ATSPage";
import ContactPage from "./pages/ContactPage";
import CoursesPage from "./pages/CoursesPage";

function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <FeaturesBanner />
      <Categories />
      <Platform />
      <Testimonials />
      <CTABanner />
      <AppDownload />
      <Stats />
      <AlumniCarousel />
      <Partners />
      <NewsSection />
    </main>
  );
}

function Layout() {
  return (
    <>
      <Topbar />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/ican" element={<ICANPage />} />
        <Route path="/ats" element={<ATSPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        {/* Fallback — redirect unknown paths to home */}
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
      <WhatsAppBtn />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
