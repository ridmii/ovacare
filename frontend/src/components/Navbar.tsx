import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Activity,
  User,
  LogOut,
  ChevronDown,
  UserCircle2,
  ChevronRight,
  Home,
  Sparkles,
  BookOpen,
  Stethoscope,
  ArrowRight,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GradientButton } from './GradientButton';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useAuth } from '../utils/AuthContext';

const API_BASE = process.env.REACT_APP_API_URL || 'http://127.0.0.1:5000';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export function Navbar({ activePage, setActivePage }: NavbarProps) {
  const { t } = useTranslation();
  const { user, isLoggedIn, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsProfileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { name: t('navbar.home'), id: 'home', icon: <Home className="h-4 w-4" /> },
    { name: t('navbar.aiScan'), id: 'scan', icon: <Sparkles className="h-4 w-4" /> },
    { name: t('navbar.education'), id: 'education', icon: <BookOpen className="h-4 w-4" /> },
    { name: t('navbar.doctors'), id: 'doctors', icon: <Stethoscope className="h-4 w-4" /> },
  ];

  const avatarUrl = user?.profileImage ? `${API_BASE}/${user.profileImage}` : user?.avatar || null;

  function handleSignOut() {
    logout();
    setIsProfileOpen(false);
    setActivePage('home');
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#302B43] bg-[#12111E]/90 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:grid lg:grid-cols-[180px_1fr_auto] lg:px-8"
        aria-label="Primary Navigation"
      >
        {/* Logo */}
        <button
          type="button"
          className="group flex flex-shrink-0 items-center gap-3 justify-self-start focus:outline-none"
          onClick={() => setActivePage('home')}
        >
          <div className="ovacare-gradient-bg flex h-10 w-10 items-center justify-center rounded-xl shadow-[0_6px_20px_-4px_rgba(144,139,250,0.5)] transition-transform duration-200 group-hover:scale-105">
            <Activity className="h-5 w-5 text-[#12111E]" strokeWidth={2.5} />
          </div>
          <span className="font-heading text-xl font-extrabold tracking-tight text-[#F4F0FA] whitespace-nowrap">
            Ova<span className="ovacare-gradient-text">Care</span>
          </span>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 justify-self-center rounded-full border border-[#302B43]/80 bg-[#171524] p-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => setActivePage(link.id)}
                className={`nav-pill-item relative flex min-h-[38px] items-center whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#F4F0FA]' : 'text-[#B8B1CC] hover:text-[#F4F0FA]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-pill"
                    className="absolute inset-0 rounded-full border border-[#908BFA]/35 bg-[#242037]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {isActive && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#908BFA]" />}
                  {link.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden shrink-0 items-center gap-2.5 justify-self-end lg:flex">
          <LanguageSwitcher />

          {isLoggedIn ? (
            <div className="flex items-center gap-2.5">
              <GradientButton
                size="sm"
                className="h-10 whitespace-nowrap"
                onClick={() => setActivePage('scan')}
              >
                {t('navbar.startScan')}
              </GradientButton>

              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setIsProfileOpen((o) => !o)}
                  className="flex h-10 items-center gap-2 rounded-full border border-[#302B43] bg-[#1C192B] pl-1 pr-3 transition hover:border-[#908BFA]/60"
                  aria-expanded={isProfileOpen}
                  aria-label={t('navbar.userMenu')}
                >
                  <div className="ovacare-gradient-bg flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-bold text-[#12111E]">
                    {avatarUrl ? (
                      <img
                        src={avatarUrl}
                        alt={user?.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserCircle2 className="h-5 w-5 text-[#12111E]" />
                    )}
                  </div>
                  <span className="max-w-[96px] truncate text-sm font-medium text-[#F4F0FA]">
                    {user?.name?.split(' ')[0]}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#888197] transition-transform ${isProfileOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-[#302B43] bg-[#1C192B] shadow-2xl"
                    >
                      <div className="border-b border-[#302B43] bg-[#171524] px-4 py-3">
                        <p className="truncate text-sm font-semibold text-[#F4F0FA]">
                          {user?.name}
                        </p>
                        <p className="truncate text-xs text-[#888197]">{user?.email}</p>
                      </div>
                      <div className="p-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setActivePage('profile');
                            setIsProfileOpen(false);
                          }}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#F4F0FA] transition hover:bg-[#242037] hover:text-[#908BFA]"
                        >
                          <User className="h-4 w-4 shrink-0 text-[#908BFA]" />
                          <span>{t('navbar.myProfileDashboard')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleSignOut}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#F17F91] transition hover:bg-[#F17F91]/10"
                        >
                          <LogOut className="h-4 w-4 shrink-0" />
                          <span>{t('navbar.signOut')}</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActivePage('login')}
                className="flex h-10 items-center whitespace-nowrap rounded-full px-3.5 text-sm font-medium text-[#B8B1CC] transition hover:bg-[#1C192B] hover:text-[#F4F0FA]"
              >
                {t('navbar.login')}
              </button>
              <GradientButton
                size="sm"
                className="h-10 whitespace-nowrap"
                onClick={() => setActivePage('signup')}
              >
                {t('navbar.signup')}
              </GradientButton>
            </div>
          )}
        </div>

        {/* Mobile / Tablet Right Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          {isLoggedIn && (
            <button
              type="button"
              onClick={() => {
                setActivePage('profile');
                setIsMobileMenuOpen(false);
              }}
              aria-label={t('navbar.myProfileDashboard')}
              className="ovacare-gradient-bg flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-xs font-bold text-[#12111E]"
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt={user?.name} className="h-full w-full object-cover" />
              ) : (
                <UserCircle2 className="h-5 w-5 text-[#12111E]" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#302B43] bg-[#1C192B] text-[#F4F0FA] transition hover:border-[#908BFA]/60"
            aria-label={isMobileMenuOpen ? t('navbar.closeMenu') : t('navbar.openMenu')}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 top-20 z-40 bg-[#12111E]/75 backdrop-blur-sm lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-full z-50 w-full border-b border-[#302B43] bg-[#171524] shadow-2xl lg:hidden"
            >
              <div className="space-y-2 px-4 pb-6 pt-4">
                {navLinks.map((link) => {
                  const isActive = activePage === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => {
                        setActivePage(link.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-base font-medium transition-colors ${
                        isActive
                          ? 'border border-[#908BFA]/35 bg-[#242037] text-[#F4F0FA]'
                          : 'text-[#B8B1CC] hover:bg-[#1C192B] hover:text-[#F4F0FA]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={isActive ? 'text-[#908BFA]' : 'text-[#888197]'}>
                          {link.icon}
                        </span>
                        {link.name}
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#888197]" />
                    </button>
                  );
                })}

                <div className="py-2">
                  <LanguageSwitcher />
                </div>

                <div className="space-y-2.5 border-t border-[#302B43] pt-4">
                  {isLoggedIn ? (
                    <>
                      <GradientButton
                        className="w-full"
                        onClick={() => {
                          setActivePage('scan');
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        {t('navbar.startScan', { defaultValue: 'Start Scan' })}
                        <ArrowRight className="h-4 w-4" />
                      </GradientButton>
                      <button
                        type="button"
                        onClick={() => {
                          setActivePage('profile');
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-xl border border-[#302B43] bg-[#1C192B] px-4 py-3.5 text-sm font-semibold text-[#F4F0FA]"
                      >
                        <span className="flex items-center gap-3">
                          <User className="h-4 w-4 text-[#908BFA]" />
                          {t('navbar.myProfileDashboard')}
                        </span>
                        <ChevronRight className="h-4 w-4 text-[#888197]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleSignOut();
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-xl border border-[#F17F91]/25 bg-[#F17F91]/10 px-4 py-3.5 text-sm font-semibold text-[#F17F91]"
                      >
                        <span className="flex items-center gap-3">
                          <LogOut className="h-4 w-4" />
                          {t('navbar.signOut')}
                        </span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <GradientButton
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                          setActivePage('login');
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        {t('navbar.login')}
                      </GradientButton>
                      <GradientButton
                        className="w-full"
                        onClick={() => {
                          setActivePage('signup');
                          setIsMobileMenuOpen(false);
                        }}
                      >
                        {t('navbar.signup')}
                      </GradientButton>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
