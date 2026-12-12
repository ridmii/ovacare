import React, { Suspense } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PageLoader } from '../components/PageLoader';
import { OvaCareChatbot } from '../components/OvaCareChatbot';
import {
  HomePage,
  ScanPage,
  EducationPage,
  DoctorsPage,
  BookingPage,
  BookingConfirmationPage,
  LoginPage,
  SignupPage,
  ProfilePage,
  ResetPasswordPage,
} from './lazyPages';

function pageFromPath(pathname: string): string {
  if (pathname.startsWith('/login')) return 'login';
  if (pathname.startsWith('/signup')) return 'signup';
  if (pathname.startsWith('/scan')) return 'scan';
  if (pathname.startsWith('/education')) return 'education';
  if (pathname.startsWith('/doctors') || pathname.startsWith('/booking')) return 'doctors';
  return 'home';
}

function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export function AppRoutes() {
  const location = useLocation();
  const navigate = useNavigate();
  const activePage = pageFromPath(location.pathname);
  const isAuthRoute =
    location.pathname.startsWith('/login') ||
    location.pathname.startsWith('/signup') ||
    location.pathname.startsWith('/reset-password');

  const setActivePage = (page: string) => {
    const routes: Record<string, string> = {
      home: '/',
      scan: '/scan',
      education: '/education',
      doctors: '/doctors',
      login: '/login',
      signup: '/signup',
      profile: '/profile',
    };
    navigate(routes[page] || '/');
  };

  return (
    <div className="min-h-screen bg-[#12111E] font-sans text-[#F4F0FA] selection:bg-[#908BFA]/30 selection:text-[#F4F0FA]">
      {!isAuthRoute && <Navbar activePage={activePage} setActivePage={setActivePage} />}

      <main className="w-full">
        <Routes location={location}>
          <Route
            path="/"
            element={
              <LazyPage>
                <HomePage setActivePage={setActivePage} />
              </LazyPage>
            }
          />
          <Route
            path="/scan"
            element={
              <LazyPage>
                <ScanPage setActivePage={setActivePage} />
              </LazyPage>
            }
          />
          <Route
            path="/education"
            element={
              <LazyPage>
                <EducationPage setActivePage={setActivePage} />
              </LazyPage>
            }
          />
          <Route
            path="/doctors"
            element={
              <LazyPage>
                <DoctorsPage setActivePage={setActivePage} />
              </LazyPage>
            }
          />
          <Route
            path="/booking/:doctorId"
            element={
              <LazyPage>
                <BookingPage />
              </LazyPage>
            }
          />
          <Route
            path="/booking/confirmation/:bookingId"
            element={
              <LazyPage>
                <BookingConfirmationPage />
              </LazyPage>
            }
          />
          <Route
            path="/login"
            element={
              <LazyPage>
                <LoginPage setActivePage={setActivePage} />
              </LazyPage>
            }
          />
          <Route
            path="/signup"
            element={
              <LazyPage>
                <SignupPage setActivePage={setActivePage} />
              </LazyPage>
            }
          />
          <Route
            path="/profile"
            element={
              <LazyPage>
                <ProfilePage setActivePage={setActivePage} />
              </LazyPage>
            }
          />
          <Route
            path="/reset-password"
            element={
              <LazyPage>
                <ResetPasswordPage setActivePage={setActivePage} />
              </LazyPage>
            }
          />
        </Routes>
      </main>

      {!isAuthRoute && <Footer setActivePage={setActivePage} />}
      {!isAuthRoute && <OvaCareChatbot setActivePage={setActivePage} />}
    </div>
  );
}
