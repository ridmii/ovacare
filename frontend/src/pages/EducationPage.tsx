import React, { useState, Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import html2pdf from 'html2pdf.js';
import {
  BookOpen,
  Download,
  Clock,
  Users,
  Star,
  ChevronRight,
  Heart,
  Brain,
  Apple,
  Dumbbell,
  Calendar,
  ExternalLink,
  CheckCircle,
} from 'lucide-react';
import { OvaryErrorBoundary } from '../components/OvaryComparison/OvaryErrorBoundary';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';

const OvaryComparison = lazy(() =>
  import('../components/OvaryComparison/OvaryComparison').then((m) => ({
    default: m.OvaryComparison,
  }))
);

interface EducationPageProps {
  setActivePage: (page: string) => void;
}

// Removed hardcoded arrays to fetch them dynamically via i18n

function BlogCardImage({
  image,
  alt,
  source,
  variant = 'blog',
}: {
  image: string;
  alt: string;
  source: string;
  variant?: 'blog' | 'story';
}) {
  return (
    <div className="relative aspect-video overflow-hidden bg-[#171524]">
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t ${
          variant === 'story'
            ? 'from-[#1C192B] via-[#1C192B]/30 to-transparent'
            : 'from-[#1C192B] via-[#1C192B]/25 to-transparent'
        }`}
      />
      <span className="absolute bottom-3 left-4 rounded-full border border-[#302B43] bg-[#12111E]/85 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#F4F0FA] backdrop-blur-md">
        {source}
      </span>
    </div>
  );
}

// PDF generator for meal plan
const generateMealPlanPDF = () => {
  const element = document.createElement('div');
  element.innerHTML = `
    <div style="padding: 40px; font-family: Arial, sans-serif; background: white;">
      <h1 style="color: #1a365d; font-size: 32px; margin-bottom: 10px;">PCOS-Friendly 7-Day Meal Plan</h1>
      <p style="color: #4a5568; font-size: 14px; margin-bottom: 20px;">Sri Lankan Traditional Foods for Hormonal Balance</p>
      
      <hr style="border: none; border-top: 2px solid #e2e8f0; margin: 20px 0;">
      
      <h2 style="color: #2d3748; font-size: 18px; margin-bottom: 15px;">Weekly Schedule</h2>
      
      <div style="margin-bottom: 20px;">
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Monday:</strong>
          <span style="color: #4a5568;">Red rice with fish curry and gotukola sambol</span>
        </div>
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Tuesday:</strong>
          <span style="color: #4a5568;">Dhal curry with brown bread and pol sambol</span>
        </div>
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Wednesday:</strong>
          <span style="color: #4a5568;">Kohila curry with red rice and tempered vegetables</span>
        </div>
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Thursday:</strong>
          <span style="color: #4a5568;">Mung bean curry with string hoppers</span>
        </div>
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Friday:</strong>
          <span style="color: #4a5568;">Spiced fish with steamed jackfruit curry</span>
        </div>
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Saturday:</strong>
          <span style="color: #4a5568;">Bitter gourd curry with red rice and chicken</span>
        </div>
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Sunday:</strong>
          <span style="color: #4a5568;">Mixed vegetable curry with coconut roti</span>
        </div>
      </div>
      
      <hr style="border: none; border-top: 2px solid #e2e8f0; margin: 20px 0;">
      
      <div style="background: #fffaf0; border: 1px solid #fed7aa; padding: 15px; border-radius: 8px; margin-top: 30px;">
        <p style="color: #92400e; font-size: 12px; margin: 0;">
          <strong>Disclaimer:</strong> This meal plan is for informational purposes. Always consult with your healthcare provider or registered dietitian before making significant dietary changes.
        </p>
      </div>
      
      <div style="margin-top: 30px; text-align: center; color: #a0aec0; font-size: 12px;">
        <p>Generated by OvaCare - Your PCOS Management Companion</p>
        <p>Date: ${new Date().toLocaleDateString()}</p>
      </div>
    </div>
  `;

  const options = {
    margin: 10,
    filename: `PCOS_7Day_Meal_Plan_${new Date().getTime()}.pdf`,
    image: { type: 'png' as const, quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { orientation: 'portrait' as const, unit: 'mm' as const, format: 'a4' as const },
  };

  html2pdf().set(options).from(element).save();
};

// PDF generator for exercise program
const generateExerciseProgramPDF = () => {
  const element = document.createElement('div');
  element.innerHTML = `
    <div style="padding: 40px; font-family: Arial, sans-serif; background: white;">
      <h1 style="color: #1a365d; font-size: 32px; margin-bottom: 10px;">PCOS-Friendly 4-Week Exercise Program</h1>
      <p style="color: #4a5568; font-size: 14px; margin-bottom: 20px;">Beginner-Friendly Workout Plan</p>
      
      <hr style="border: none; border-top: 2px solid #e2e8f0; margin: 20px 0;">
      
      <h2 style="color: #2d3748; font-size: 18px; margin-bottom: 15px;">Weekly Breakdown</h2>
      
      <div style="margin-bottom: 20px;">
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Week 1:</strong>
          <span style="color: #4a5568;">Cardio: 15 min, Strength: 2x/week, HIIT: Optional</span>
        </div>
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Week 2:</strong>
          <span style="color: #4a5568;">Cardio: 20 min, Strength: 2x/week, HIIT: Optional</span>
        </div>
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Week 3:</strong>
          <span style="color: #4a5568;">Cardio: 25 min, Strength: 2x/week, HIIT: 1x/week</span>
        </div>
        <div style="display: flex; padding: 12px; margin: 8px 0; background: #f7fafc; border-left: 4px solid #7c2d7f;">
          <strong style="color: #7c2d7f; width: 150px; min-width: 150px;">Week 4:</strong>
          <span style="color: #4a5568;">Cardio: 30 min, Strength: 2x/week, HIIT: 1x/week</span>
        </div>
      </div>

      <h2 style="color: #2d3748; font-size: 18px; margin: 25px 0 15px 0;">Exercise Types</h2>
      
      <div style="margin-bottom: 20px;">
        <h3 style="color: #7c2d7f; font-size: 16px; margin: 15px 0 10px 0;">Strength Training (2-3x/week)</h3>
        <p style="color: #4a5568;">Builds muscle mass, improves metabolism, enhances insulin sensitivity</p>
        <p style="color: #4a5568; margin: 5px 0;">Examples: Weightlifting, Resistance bands, Bodyweight exercises</p>
        
        <h3 style="color: #7c2d7f; font-size: 16px; margin: 15px 0 10px 0;">Cardio Exercise (150 min/week)</h3>
        <p style="color: #4a5568;">Improves heart health, supports weight management, boosts mood</p>
        <p style="color: #4a5568; margin: 5px 0;">Examples: Brisk walking, Swimming, Cycling</p>
        
        <h3 style="color: #7c2d7f; font-size: 16px; margin: 15px 0 10px 0;">HIIT Training (1-2x/week)</h3>
        <p style="color: #4a5568;">Time efficient, metabolic boost, helps hormone balance</p>
        <p style="color: #4a5568; margin: 5px 0;">Examples: Interval running, Circuit training, Tabata</p>
      </div>
      
      <hr style="border: none; border-top: 2px solid #e2e8f0; margin: 20px 0;">
      
      <div style="background: #fffaf0; border: 1px solid #fed7aa; padding: 15px; border-radius: 8px; margin-top: 30px;">
        <p style="color: #92400e; font-size: 12px; margin: 0;">
          <strong>Important Notes:</strong>
          <br/>• Start at your own pace and gradually increase intensity
          <br/>• Consult your healthcare provider before starting a new exercise program
          <br/>• Stay hydrated and listen to your body
          <br/>• Rest days are important for recovery
        </p>
      </div>
      
      <div style="margin-top: 30px; text-align: center; color: #a0aec0; font-size: 12px;">
        <p>Generated by OvaCare - Your PCOS Management Companion</p>
        <p>Date: ${new Date().toLocaleDateString()}</p>
      </div>
    </div>
  `;

  const options = {
    margin: 10,
    filename: `PCOS_Exercise_Program_${new Date().getTime()}.pdf`,
    image: { type: 'png' as const, quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { orientation: 'portrait' as const, unit: 'mm' as const, format: 'a4' as const },
  };

  html2pdf().set(options).from(element).save();
};

// Add to calendar function
const addExerciseProgramToCalendar = () => {
  const startDate = new Date();
  const endDate = new Date(startDate.getTime() + 28 * 24 * 60 * 60 * 1000); // 4 weeks later

  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//OvaCare//PCOS Exercise Program//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:PCOS Exercise Program
X-WR-TIMEZONE:UTC
BEGIN:VEVENT
DTSTART:${formatDateForICS(startDate)}
DTEND:${formatDateForICS(endDate)}
DTSTAMP:${formatDateForICS(new Date())}
UID:pcos-exercise-${new Date().getTime()}@ovacare.com
CREATED:${formatDateForICS(new Date())}
DESCRIPTION:PCOS-Friendly 4-Week Beginner Exercise Program\\n\\nWeekly breakdown:\\nWeek 1: Cardio 15 min\\, Strength 2x/week\\nWeek 2: Cardio 20 min\\, Strength 2x/week\\nWeek 3: Cardio 25 min\\, Strength 2x/week\\, HIIT 1x/week\\nWeek 4: Cardio 30 min\\, Strength 2x/week\\, HIIT 1x/week
LOCATION:Home
SEQUENCE:0
STATUS:CONFIRMED
SUMMARY:PCOS 4-Week Exercise Program
TRANSP:OPAQUE
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsContent], { type: 'text/calendar' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `PCOS_Exercise_Program_${new Date().getTime()}.ics`;
  link.click();
  window.URL.revokeObjectURL(url);
};

// Helper function to format date for ICS format
const formatDateForICS = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}${month}${day}T${hours}${minutes}${seconds}Z`;
};

export function EducationPage({ setActivePage }: EducationPageProps) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = t('education.tabs', { returnObjects: true }) as Array<{
    id: string;
    label: string;
    icon: string;
  }>;

  const iconMap: Record<string, React.ReactNode> = {
    BookOpen: <BookOpen className="w-4 h-4" />,
    Apple: <Apple className="w-4 h-4" />,
    Dumbbell: <Dumbbell className="w-4 h-4" />,
    Heart: <Heart className="w-4 h-4" />,
    Brain: <Brain className="w-4 h-4" />,
  };

  const containerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div className="min-h-screen bg-[#12111E] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
        >
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#302B43] bg-[#1C192B] px-4 py-1.5 text-xs font-semibold text-[#908BFA]">
              <BookOpen className="h-3.5 w-3.5" />
              {t('educationRedesign.libraryBadge')}
            </div>
            <h1 className="font-heading text-3xl font-extrabold text-[#F4F0FA] sm:text-4xl lg:text-5xl">
              {t('education.pageTitle')}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#B8B1CC] sm:text-lg">
              {t('education.pageSubtitle')}
            </p>
          </div>

          {/* Featured Article Banner */}
          <GlassCard className="mb-10 overflow-hidden p-0" glow>
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171524] lg:col-span-5 lg:aspect-auto lg:h-full">
                <img
                  src="/assets/blogs/insomnia.jpg"
                  alt="Featured PCOS guide"
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1C192B]/80 hidden lg:block" />
              </div>
              <div className="p-6 sm:p-8 lg:col-span-7">
                <div className="mb-3 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#908BFA]/35 bg-[#908BFA]/15 px-3 py-1 text-xs font-semibold text-[#908BFA]">
                    {t('educationRedesign.featuredBadge')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#888197]">
                    <Clock className="h-3.5 w-3.5" /> {t('educationRedesign.readTimeSixMin')}
                  </span>
                </div>
                <h2 className="font-heading text-2xl font-bold text-[#F4F0FA] sm:text-3xl">
                  {t('education.overview.understandingPcos')}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#B8B1CC] sm:text-base">
                  {t('education.overview.introText')}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <GradientButton size="sm" onClick={() => setActiveTab('overview')}>
                    {t('educationRedesign.readOverview')}
                    <ChevronRight className="h-4 w-4" />
                  </GradientButton>
                  <GradientButton
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab('research')}
                  >
                    {t('educationRedesign.browseResearch')}
                  </GradientButton>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Tab Navigation */}
          <div className="mb-10">
            <div className="flex flex-wrap justify-center gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'ovacare-gradient-bg text-[#12111E] shadow-ovacare-glow'
                      : 'border border-[#302B43] bg-[#1C192B] text-[#B8B1CC] hover:border-[#908BFA]/50 hover:text-[#F4F0FA]'
                  }`}
                >
                  {iconMap[tab.icon] || <BookOpen className="h-4 w-4" />}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content Sections */}
          <motion.div
            key={activeTab}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.3,
            }}
          >
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* What is PCOS */}
                <GlassCard className="p-8">
                  <h2 className="text-2xl font-bold text-ovacare-navy mb-6">
                    {t('education.overview.understandingPcos')}
                  </h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <p className="text-ovacare-gray leading-relaxed">
                        {t('education.overview.introText')}
                      </p>
                      <div className="rounded-xl border border-[#302B43] bg-[#242037] p-4">
                        <h4 className="mb-2 font-heading font-bold text-[#F4F0FA]">
                          {t('education.overview.keyStatistics')}
                        </h4>
                        <ul className="space-y-1.5 text-sm text-[#B8B1CC]">
                          {(t('education.overview.stats', { returnObjects: true }) as string[]).map(
                            (stat, i) => (
                              <li key={i}>• {stat}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-heading font-bold text-[#F4F0FA]">
                        {t('education.overview.commonSymptoms')}
                      </h4>
                      <div className="grid grid-cols-1 gap-2.5">
                        {(
                          t('education.overview.symptoms', { returnObjects: true }) as string[]
                        ).map((symptom, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 rounded-xl border border-[#302B43] bg-[#171524] p-3 text-[#F4F0FA]"
                          >
                            <div className="h-2 w-2 rounded-full bg-[#908BFA]" />
                            <span className="text-sm">{symptom}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>

                {/* Diagnosis */}
                <GlassCard className="p-8">
                  <h3 className="text-xl font-bold text-ovacare-navy mb-4">
                    {t('education.overview.diagnosisCriteria')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {(
                      t('education.overview.diagnosisCriteriaItems', {
                        returnObjects: true,
                      }) as Array<{
                        title: string;
                        description: string;
                      }>
                    ).map((criterion, i) => (
                      <div key={i} className="rounded-xl border border-[#302B43] bg-[#242037] p-5">
                        <h4 className="mb-2 font-heading font-bold text-[#F4F0FA]">
                          {criterion.title}
                        </h4>
                        <p className="text-sm leading-relaxed text-[#B8B1CC]">
                          {criterion.description}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 rounded-xl border border-[#908BFA]/30 bg-[#908BFA]/10 p-4">
                    <p className="text-sm text-[#F4F0FA]">
                      {t('education.overview.diagnosisNote')}
                    </p>
                  </div>
                </GlassCard>

                {/* 3D Ovary Comparison */}
                <GlassCard className="p-6">
                  <h3 className="mb-1 font-heading text-xl font-bold text-[#F4F0FA]">
                    {t('educationRedesign.ovary3dTitle')}
                  </h3>
                  <p className="mb-4 text-sm text-[#B8B1CC]">
                    {t('educationRedesign.ovary3dSubtitle')}
                  </p>
                  <OvaryErrorBoundary>
                    <Suspense
                      fallback={
                        <div
                          style={{
                            minHeight: '260px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: '#14172b',
                            borderRadius: '14px',
                            color: '#94a3b8',
                            fontSize: '14px',
                          }}
                        >
                          {t('educationRedesign.loading3d')}
                        </div>
                      }
                    >
                      <OvaryComparison />
                    </Suspense>
                  </OvaryErrorBoundary>
                </GlassCard>

                {/* Educational Videos */}
                <div className="space-y-6">
                  <h3 className="font-heading text-2xl font-bold text-[#F4F0FA]">
                    {t('educationRedesign.educationalVideos')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      {
                        title: "What Is Polycystic Ovary Syndrome? | Ask Cleveland Clinic's Expert",
                        videoId: 'HzG-zaMYZZ8',
                        author: 'Cleveland Clinic',
                      },
                      {
                        title:
                          'Polycystic Ovarian Syndrome (PCOS) Symptoms Explained: Common & Uncommon Signs',
                        videoId: '88C2El_EIBw',
                        author: 'Dr. Lora Shahine, MD',
                      },
                    ].map((video, i) => (
                      <GlassCard
                        key={i}
                        className="p-0 overflow-hidden hover:shadow-lg transition-shadow"
                      >
                        <div className="aspect-video bg-black">
                          <iframe
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/${video.videoId}`}
                            title={video.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="w-full h-full"
                          />
                        </div>
                        <div className="p-4">
                          <h4 className="font-bold text-ovacare-navy mb-2 line-clamp-2">
                            {video.title}
                          </h4>
                          <p className="text-sm text-ovacare-gray flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {video.author}
                          </p>
                        </div>
                      </GlassCard>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* NUTRITION TAB */}
            {activeTab === 'nutrition' && (
              <motion.div
                className="space-y-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {/* Diet Plans */}
                <motion.div variants={itemVariants}>
                  <GlassCard className="p-8">
                    <h2 className="text-2xl font-bold text-ovacare-navy mb-6">
                      {t('education.nutrition.dietPlans')}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {(
                        t('education.nutrition.diets', { returnObjects: true }) as Array<{
                          name: string;
                          description: string;
                          keyFoods: string[];
                        }>
                      ).map((diet, i) => {
                        const colors = [
                          'from-[#58C995] to-[#908BFA]',
                          'from-[#908BFA] to-[#B18CF5]',
                          'from-[#B18CF5] to-[#F18BAF]',
                        ];
                        return (
                          <div
                            key={i}
                            className="rounded-xl border border-[#302B43] bg-[#242037] p-6"
                          >
                            <div
                              className={`mb-4 h-1.5 w-full rounded-full bg-gradient-to-r ${colors[i % colors.length]}`}
                            />
                            <h3 className="mb-2 font-heading font-bold text-[#F4F0FA]">
                              {diet.name}
                            </h3>
                            <p className="mb-4 text-sm text-[#B8B1CC]">{diet.description}</p>
                            <div className="space-y-2">
                              <p className="text-xs font-semibold text-[#908BFA]">
                                {t('education.nutrition.keyFoods')}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {diet.keyFoods.map((food, fi) => (
                                  <span
                                    key={fi}
                                    className="rounded-full border border-[#302B43] bg-[#1C192B] px-2.5 py-0.5 text-xs text-[#F4F0FA]"
                                  >
                                    {food}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </GlassCard>
                </motion.div>

                {/* Meal Plans */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <motion.div variants={itemVariants}>
                    <GlassCard className="p-6">
                      <h3 className="text-xl font-bold text-ovacare-navy mb-4">
                        {t('education.nutrition.mealPlan')}
                      </h3>
                      <div className="space-y-3">
                        {(
                          t('education.nutrition.mealPlanDays', { returnObjects: true }) as Array<{
                            day: string;
                            meal: string;
                          }>
                        ).map((item, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between rounded-xl border border-[#302B43] bg-[#171524] p-3"
                          >
                            <span className="font-medium text-[#F4F0FA]">{item.day}</span>
                            <span className="max-w-[60%] text-right text-sm text-[#B8B1CC]">
                              {item.meal}
                            </span>
                          </div>
                        ))}
                      </div>
                      <GradientButton
                        className="w-full mt-4"
                        variant="outline"
                        onClick={generateMealPlanPDF}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        {t('education.nutrition.downloadFullPlan')}
                      </GradientButton>
                    </GlassCard>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <GlassCard className="p-6">
                      <h3 className="text-xl font-bold text-ovacare-navy mb-4">
                        {t('education.nutrition.foodsToAvoidTitle')}
                      </h3>
                      <div className="space-y-3">
                        {(
                          t('education.nutrition.foodsToAvoid', { returnObjects: true }) as any[]
                        ).map((item, i) => (
                          <div
                            key={i}
                            className="rounded-xl border border-[#F17F91]/30 bg-[#F17F91]/10 p-3.5"
                          >
                            <div className="font-semibold text-[#F17F91]">{item.category}</div>
                            <div className="mt-0.5 text-sm text-[#B8B1CC]">{item.examples}</div>
                          </div>
                        ))}
                      </div>
                    </GlassCard>
                  </motion.div>
                </div>

                {/* Supplements */}
                <motion.div variants={itemVariants}>
                  <GlassCard className="p-8">
                    <h3 className="text-xl font-bold text-ovacare-navy mb-6">
                      {t('education.nutrition.supplementsTitle')}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      {(t('education.nutrition.supplements', { returnObjects: true }) as any[]).map(
                        (supp, i) => (
                          <div
                            key={i}
                            className="rounded-xl border border-[#302B43] bg-[#242037] p-5 text-center"
                          >
                            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#908BFA]/15">
                              <span className="text-lg">💊</span>
                            </div>
                            <h4 className="mb-1 font-heading font-bold text-[#F4F0FA]">
                              {supp.name}
                            </h4>
                            <p className="mb-2 text-xs text-[#B8B1CC]">{supp.benefit}</p>
                            <p className="text-xs font-semibold text-[#908BFA]">{supp.dosage}</p>
                          </div>
                        )
                      )}
                    </div>
                    <div className="mt-5 rounded-xl border border-[#F3BE73]/30 bg-[#F3BE73]/10 p-4">
                      <p className="text-sm text-[#F4F0FA]">
                        <strong className="text-[#F3BE73]">
                          {t('education.nutrition.supplementsDisclaimer').split(':')[0]}:
                        </strong>{' '}
                        <span className="text-[#B8B1CC]">
                          {t('education.nutrition.supplementsDisclaimer').split(':')[1]}
                        </span>
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>

                {/* Nutrition Video */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5 }}
                >
                  <GlassCard className="p-0 overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-black">
                      <iframe
                        width="100%"
                        height="100%"
                        src="https://www.youtube.com/embed/F6JBFWrEvFc"
                        title="PCOS: What Every Woman Needs to Know | Doctor's 11-Minute Guide"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-ovacare-navy mb-2">
                        {t('education.nutrition.videoTitle')}
                      </h4>
                      <p className="text-sm text-ovacare-gray flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        Dr Pal
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>
              </motion.div>
            )}

            {/* EXERCISE TAB */}
            {activeTab === 'exercise' && (
              <motion.div
                className="space-y-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <GlassCard className="p-8">
                    <h2 className="text-2xl font-bold text-ovacare-navy mb-6">
                      {t('education.exercise.exerciseGuidelines')}
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                      <div>
                        <h3 className="text-lg font-bold text-ovacare-navy mb-4">
                          {t('education.exercise.guidelines')}
                        </h3>
                        <p className="text-ovacare-gray mb-6">{t('education.exercise.subtitle')}</p>
                        <ul className="space-y-3">
                          {(
                            t('education.exercise.benefits', { returnObjects: true }) as string[]
                          ).map((benefit, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                              <span className="text-ovacare-gray">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-gradient-to-br from-ovacare-purple/10 to-ovacare-pink/10 p-6 rounded-lg">
                        <h4 className="font-bold text-ovacare-navy mb-3">
                          {t('education.exercise.weeklyGoals')}
                        </h4>
                        <div className="space-y-2 text-sm">
                          {(t('education.exercise.goals', { returnObjects: true }) as any[]).map(
                            (goal, i) => (
                              <div key={i} className="flex justify-between">
                                <span>{goal.type}:</span>
                                <span className="font-medium">{goal.range}</span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>

                {/* Exercise Types */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(t('education.exercise.exerciseTypes', { returnObjects: true }) as any[]).map(
                    (exercise, i) => (
                      <motion.div key={i} variants={itemVariants}>
                        <GlassCard className="p-6 h-full">
                          <div className="text-center mb-4">
                            <div className="text-4xl mb-2">{exercise.icon}</div>
                            <h3 className="font-bold text-ovacare-navy">{exercise.type}</h3>
                            <p className="text-sm text-ovacare-purple font-medium">
                              {exercise.frequency}
                            </p>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <p className="text-xs font-medium text-ovacare-gray mb-2">
                                {t('education.exercise.benefitsLabel')}
                              </p>
                              {exercise.benefits.map((benefit: string, bi: number) => (
                                <div
                                  key={bi}
                                  className="mb-1.5 rounded-lg border border-[#302B43] bg-[#171524] px-2.5 py-1.5 text-xs text-[#F4F0FA]"
                                >
                                  {benefit}
                                </div>
                              ))}
                            </div>

                            <div>
                              <p className="text-xs font-medium text-ovacare-gray mb-2">
                                {t('education.exercise.examplesLabel')}
                              </p>
                              {exercise.examples.map((example: string, ei: number) => (
                                <div key={ei} className="text-xs text-ovacare-gray">
                                  • {example}
                                </div>
                              ))}
                            </div>
                          </div>
                        </GlassCard>
                      </motion.div>
                    )
                  )}
                </div>

                {/* Sample Workout Plans */}
                <motion.div variants={itemVariants}>
                  <GlassCard className="p-8">
                    <h3 className="text-xl font-bold text-ovacare-navy mb-6">
                      {t('education.exercise.fourWeekProgram')}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {(t('education.exercise.programWeeks', { returnObjects: true }) as any[]).map(
                        (weekData, index) => (
                          <div
                            key={index}
                            className="rounded-xl border border-[#302B43] bg-[#242037] p-4"
                          >
                            <h4 className="mb-3 font-heading font-bold text-[#908BFA]">
                              {weekData.week}
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>{t('education.exercise.cardioLabel') || 'Cardio:'}</span>
                                <span>{weekData.cardio}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>{t('education.exercise.strengthLabel') || 'Strength:'}</span>
                                <span>{weekData.strength}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>{t('education.exercise.hiitLabel') || 'HIIT:'}</span>
                                <span>{weekData.hiit}</span>
                              </div>
                            </div>
                          </div>
                        )
                      )}
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-4">
                      <GradientButton onClick={generateExerciseProgramPDF}>
                        <Download className="w-4 h-4 mr-2" />
                        {t('education.exercise.downloadProgram')}
                      </GradientButton>
                      <GradientButton variant="outline" onClick={addExerciseProgramToCalendar}>
                        <Calendar className="w-4 h-4 mr-2" />
                        {t('education.exercise.addToCalendar')}
                      </GradientButton>
                    </div>
                  </GlassCard>
                </motion.div>

                {/* Exercise Video */}
                <motion.div variants={itemVariants}>
                  <GlassCard className="p-0 overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-black">
                      <iframe
                        width="100%"
                        height="100%"
                        src="https://www.youtube.com/embed/YukpAFgNJM8"
                        title="PCOS Weight Loss Workout | Hormonal Imbalances, Irregular Periods (Beginner, Low Impact)"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-ovacare-navy mb-2 line-clamp-2">
                        PCOS Weight Loss Workout | Hormonal Imbalances, Irregular Periods (Beginner,
                        Low Impact)
                      </h4>
                      <p className="text-sm text-ovacare-gray flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        Akshaya Agnes
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>
              </motion.div>
            )}

            {/* MENTAL HEALTH TAB */}
            {activeTab === 'mental' && (
              <motion.div
                className="space-y-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <GlassCard className="p-8">
                    <h2 className="text-2xl font-bold text-ovacare-navy mb-6">
                      {t('education.mental.mentalHealthTitle')}
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-lg font-bold text-ovacare-navy mb-4">
                          {t('education.mental.understandingConnection')}
                        </h3>
                        <p className="text-ovacare-gray mb-4 leading-relaxed">
                          {t('education.mental.connectionText')}
                        </p>

                        <div className="mb-4 rounded-xl border border-[#F17F91]/30 bg-[#F17F91]/10 p-4">
                          <h4 className="mb-2 font-semibold text-[#F17F91]">
                            {t('education.mental.mentalHealthChallenges')}
                          </h4>
                          <ul className="space-y-1 text-sm text-[#B8B1CC]">
                            {(
                              t('education.mental.challenges', { returnObjects: true }) as string[]
                            ).map((challenge, i) => (
                              <li key={i}>• {challenge}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div>
                        <h3 className="mb-4 font-heading text-lg font-bold text-[#F4F0FA]">
                          {t('education.mental.copingStrategies')}
                        </h3>
                        <div className="space-y-3">
                          {(
                            t('education.mental.strategies', { returnObjects: true }) as Array<{
                              title: string;
                              description: string;
                            }>
                          ).map((item, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3 rounded-xl border border-[#58C995]/30 bg-[#58C995]/10 p-3.5"
                            >
                              <Heart className="mt-0.5 h-5 w-5 shrink-0 text-[#58C995]" />
                              <div>
                                <div className="font-semibold text-[#58C995]">{item.title}</div>
                                <div className="text-sm text-[#B8B1CC]">{item.description}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>

                {/* Mental Health Resources */}
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <motion.div variants={itemVariants} className="flex-1 w-full min-w-0">
                    <GlassCard className="p-6">
                      <h3 className="text-lg font-bold text-ovacare-navy mb-4">
                        {t('education.mental.crisisResources')}
                      </h3>
                      <div className="space-y-4">
                        <div className="rounded-xl border border-[#F17F91]/30 bg-[#F17F91]/10 p-4">
                          <div className="mb-1 font-semibold text-[#F17F91]">
                            {t('education.mental.crisisTextLine')}
                          </div>
                          <div className="text-sm text-[#F4F0FA]">
                            {t('education.mental.crisisTextLineValue')}
                          </div>
                        </div>
                        <div className="rounded-xl border border-[#908BFA]/30 bg-[#908BFA]/10 p-4">
                          <div className="mb-1 font-semibold text-[#908BFA]">
                            {t('education.mental.suicidePrevention')}
                          </div>
                          <div className="text-sm text-[#F4F0FA]">
                            {t('education.mental.suicidePreventionValue')}
                          </div>
                        </div>
                        <div className="rounded-xl border border-[#B18CF5]/30 bg-[#242037] p-4">
                          <div className="mb-1 font-semibold text-[#B18CF5]">
                            {t('education.mental.pcosChallenge')}
                          </div>
                          <p className="mb-2 text-sm text-[#B8B1CC]">
                            {t('education.mental.pcosChallengeText')}
                          </p>
                          <a
                            href="https://web.facebook.com/pcossrilanka/?_rdc=1&_rdr#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-semibold text-[#908BFA] underline hover:text-[#F18BAF]"
                          >
                            {t('education.mental.pcosChallengeLink')}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <div className="mt-4 border-t border-[#302B43] pt-4">
                            <div className="mb-1 font-semibold text-[#B18CF5]">
                              {t('education.mental.fpaTitle')}
                            </div>
                            <p className="mb-2 text-sm text-[#B8B1CC]">
                              {t('education.mental.fpaText')}
                            </p>
                            <div className="text-sm text-[#F4F0FA]">
                              <a href="tel:0765884881" className="text-[#908BFA] hover:underline">
                                076 588 4881
                              </a>
                              <span className="text-[#888197]"> / </span>
                              <a href="tel:+94112555455" className="text-[#908BFA] hover:underline">
                                +94 112 555 455
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>

                  <motion.div variants={itemVariants} className="w-full md:w-72 flex-shrink-0">
                    <GlassCard className="p-4">
                      <h3 className="text-lg font-bold text-ovacare-navy mb-3">
                        {t('education.mental.recommendedApps')}
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {(() => {
                          const baseApps = [
                            { rating: 4.8, image: '/assets/headspace.jpg' },
                            { rating: 4.7, image: '/assets/calm.jpg' },
                            { rating: 4.6, image: '/assets/betterhelp.png' },
                            { rating: 4.5, image: '/assets/moodmeter.png' },
                          ];
                          const tApps = t('education.mental.apps', {
                            returnObjects: true,
                          }) as Array<{ name: string; purpose: string }>;
                          return baseApps.map((base, i) => {
                            const app = { ...base, ...tApps[i] };
                            return (
                              <div
                                key={i}
                                className="flex aspect-square flex-col items-center justify-center rounded-xl border border-[#302B43] bg-[#242037] p-2.5 text-center"
                              >
                                <img
                                  src={app.image}
                                  alt={`${app.name} app icon`}
                                  className="h-10 w-10 rounded-xl border border-[#302B43] object-cover"
                                />
                                <div className="mt-1.5 text-xs font-semibold leading-tight text-[#F4F0FA]">
                                  {app.name}
                                </div>
                                <div className="mt-0.5 line-clamp-2 text-[10px] leading-tight text-[#888197]">
                                  {app.purpose}
                                </div>
                                <div className="mt-1 flex items-center gap-0.5">
                                  <Star className="h-3 w-3 fill-current text-[#F3BE73]" />
                                  <span className="text-xs font-medium text-[#F4F0FA]">
                                    {app.rating}
                                  </span>
                                </div>
                              </div>
                            );
                          });
                        })()}
                      </div>
                    </GlassCard>
                  </motion.div>
                </div>

                {/* Mental Health Videos */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-ovacare-navy">
                      {t('education.mental.videosTitle')}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {(t('education.mental.videos', { returnObjects: true }) as any[]).map(
                        (video, i) => (
                          <GlassCard
                            key={i}
                            className="p-0 overflow-hidden hover:shadow-lg transition-shadow"
                          >
                            <div className="aspect-video bg-black">
                              <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${['wmJAdzobb_k', 'IVBScaWiVy0'][i]}`}
                                title={video.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                className="w-full h-full"
                              />
                            </div>
                            <div className="p-3">
                              <h4 className="font-semibold text-ovacare-navy text-sm">
                                {video.title}
                              </h4>
                            </div>
                          </GlassCard>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* BLOGS & RESEARCHES TAB */}
            {activeTab === 'research' && (
              <motion.div
                className="space-y-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <GlassCard className="p-8">
                    <h2 className="text-2xl font-bold text-ovacare-navy mb-3">
                      {t('education.research.blogsTitle')}
                    </h2>
                    <p className="text-ovacare-gray max-w-3xl">
                      {t('education.research.blogsSubtitle')}
                    </p>
                  </GlassCard>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-ovacare-navy">
                      {t('education.research.blogsTitle')}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {(t('education.research.blogs', { returnObjects: true }) as any[]).map(
                        (article, i) => (
                          <a
                            key={i}
                            href={
                              [
                                'https://www.clairepettitt.com/blog/pcos-and-insomnia',
                                'https://www.clairepettitt.com/blog/pcos-and-ibs',
                                'https://www.clairepettitt.com/blog/15-pcos-friendly-vegetarian-recipes',
                                'https://www.clairepettitt.com/blog/pcos-friendly-soups',
                              ][i]
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block group"
                          >
                            <GlassCard
                              className="h-full overflow-hidden p-0 transition-all duration-300 group-hover:-translate-y-1"
                              hover
                            >
                              <BlogCardImage
                                image={
                                  [
                                    '/assets/blogs/insomnia.jpg',
                                    '/assets/blogs/ibs.jpg',
                                    '/assets/blogs/vegetarian-recipes.jpg',
                                    '/assets/blogs/soups.jpg',
                                  ][i]
                                }
                                alt={article.title}
                                source={article.source}
                              />
                              <div className="p-5">
                                <span className="mb-2 inline-block rounded-full border border-[#908BFA]/35 bg-[#908BFA]/15 px-2.5 py-0.5 text-xs font-semibold text-[#908BFA]">
                                  {t('education.research.blogTag')}
                                </span>
                                <h4 className="mb-2 font-heading font-bold text-[#F4F0FA] transition-colors group-hover:text-[#908BFA]">
                                  {article.title}
                                </h4>
                                <p className="mb-3 line-clamp-2 text-sm text-[#B8B1CC]">
                                  {article.excerpt}
                                </p>
                                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#908BFA]">
                                  {t('education.research.readFullArticle')}
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </span>
                              </div>
                            </GlassCard>
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-ovacare-navy">
                      {t('education.research.successStoriesTitle')}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {(
                        t('education.research.successStories', { returnObjects: true }) as any[]
                      ).map((story, i) => (
                        <a
                          key={i}
                          href={
                            [
                              'https://www.pcosnutrition.com/olympic-athlete-beat-pcos/?srsltid=AfmBOop2S90O84iIW0w4JdudLcMa3NC_VzSQISFe4rXz9UxIDRCQwY0-',
                              'https://thesmooco.com/blogs/blog/my-pcos-success-story?srsltid=AfmBOorvRf7NUJiB_oyG9RrP7haZUqJ1JEFWpBkdZo0VwIedwpl317IL',
                            ][i]
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block group"
                        >
                          <GlassCard
                            className="h-full overflow-hidden p-0 transition-all duration-300 group-hover:-translate-y-1"
                            hover
                          >
                            <BlogCardImage
                              image={
                                [
                                  '/assets/blogs/olympic-athlete.jpg',
                                  '/assets/blogs/success-story.jpg',
                                ][i]
                              }
                              alt={story.title}
                              source={story.source}
                              variant="story"
                            />
                            <div className="p-5">
                              <span className="mb-2 inline-block rounded-full border border-[#58C995]/35 bg-[#58C995]/15 px-2.5 py-0.5 text-xs font-semibold text-[#58C995]">
                                {t('education.research.successStoryTag')}
                              </span>
                              <h4 className="mb-2 font-heading font-bold text-[#F4F0FA] transition-colors group-hover:text-[#908BFA]">
                                {story.title}
                              </h4>
                              <p className="mb-3 line-clamp-2 text-sm text-[#B8B1CC]">
                                {story.excerpt}
                              </p>
                              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#908BFA]">
                                {t('education.research.readFullStory')}
                                <ExternalLink className="h-3.5 w-3.5" />
                              </span>
                            </div>
                          </GlassCard>
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            className="text-center mt-16"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.5,
            }}
          >
            <GlassCard className="p-8" glow>
              <h3 className="mb-4 font-heading text-2xl font-bold text-[#F4F0FA]">
                {t('education.cta.title')}
              </h3>
              <p className="mx-auto mb-6 max-w-2xl text-[#B8B1CC]">{t('education.cta.subtitle')}</p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <GradientButton size="lg" onClick={() => setActivePage('scan')}>
                  {t('education.cta.startScan')}
                </GradientButton>
                <GradientButton
                  variant="outline"
                  size="lg"
                  onClick={() => setActivePage('doctors')}
                >
                  {t('education.cta.findSpecialist')}
                </GradientButton>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
