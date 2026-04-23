import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const PAGE_TITLES = {
  '/':               'ICAN Online Tutors — Pass Your Professional Exams at First Attempt',
  '/about':          'About Us | ICAN Online Tutors',
  '/ican':           'ICAN Courses & Plans | ICAN Online Tutors',
  '/ats':            'ATS Courses & Plans | ICAN Online Tutors',
  '/contact':        'Contact Us | ICAN Online Tutors',
  '/courses':        'Browse All Courses | ICAN Online Tutors',
  '/login':          'Sign In | ICAN Online Tutors',
  '/signup':         'Create Account | ICAN Online Tutors',
  '/cart':           'Your Cart | ICAN Online Tutors',
  '/blog-news':      'Blog & News | ICAN Online Tutors',
  '/faqs':           'FAQs | ICAN Online Tutors',
  '/ican-results':   'ICAN Results | ICAN Online Tutors',
  '/ats-results':    'ATS Results | ICAN Online Tutors',
  '/ican-resources': 'ICAN Free Resources | ICAN Online Tutors',
  '/ats-resources':  'ATS Free Resources | ICAN Online Tutors',
};

export default function usePageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = PAGE_TITLES[pathname] ?? 'ICAN Online Tutors';
  }, [pathname]);
}
