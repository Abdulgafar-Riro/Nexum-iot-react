import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/global.css';

import { CartProvider } from './context/CartContext';
import usePageTitle from './hooks/usePageTitle';
import useScrollToTop from './hooks/useScrollToTop';
import PageLoader from './components/PageLoader';
import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';

import Hero from './components/Hero';
import FeaturesBanner from './components/FeaturesBanner';
import Categories from './components/Categories';
import Platform from './components/Platform';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';
import AppDownload from './components/AppDownload';
import Stats from './components/Stats';
import AlumniCarousel from './components/AlumniCarousel';
import Partners from './components/Partners';
import NewsSection from './components/NewsSection';

import AboutPage from './pages/AboutPage';
import ICANPage from './pages/ICANPage';
import ATSPage from './pages/ATSPage';
import ContactPage from './pages/ContactPage';
import CoursesPage from './pages/CoursesPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import CartPage from './pages/CartPage';
import BlogNewsPage from './pages/BlogNewsPage';
import ICANResultsPage from './pages/ICANResultsPage';
import ATSResultsPage from './pages/ATSResultsPage';
import ICANResourcesPage from './pages/ICANResourcesPage';
import ATSResourcesPage from './pages/ATSResourcesPage';
import FAQsPage from './pages/FAQsPage';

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
  usePageTitle();
  return (
    <>
      <PageLoader />
      <Topbar />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/ican" element={<ICANPage />} />
        <Route path="/ats" element={<ATSPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/blog-news" element={<BlogNewsPage />} />
        <Route path="/faqs" element={<FAQsPage />} />
        <Route path="/ican-results" element={<ICANResultsPage />} />
        <Route path="/ats-results" element={<ATSResultsPage />} />
        <Route path="/ican-resources" element={<ICANResourcesPage />} />
        <Route path="/ats-resources" element={<ATSResourcesPage />} />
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
      <CartProvider>
        <Layout />
      </CartProvider>
    </BrowserRouter>
  );
}
