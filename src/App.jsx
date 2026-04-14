import React from 'react';
import './styles/global.css';

import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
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
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';

export default function App() {
  return (
    <>
      <Topbar />
      <Navbar />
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
      <Footer />
      <WhatsAppBtn />
    </>
  );
}
