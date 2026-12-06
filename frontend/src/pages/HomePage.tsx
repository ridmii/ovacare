import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  UploadCloud,
  Brain,
  FileText,
  Stethoscope,
  ShieldCheck,
  Lock,
  Trash2,
  AlertCircle,
  ArrowRight,
  BookOpen,
  Clock,
  Sparkles,
  CheckCircle2,
  MapPin,
  Layers,
  Eye,
  GraduationCap,
} from 'lucide-react'
import { GlassCard } from '../components/GlassCard'
import { GradientButton } from '../components/GradientButton'
import { FloatingElements } from '../components/FloatingElements'

interface HomePageProps {
  setActivePage: (page: string) => void
}

const STEP_ICONS = [UploadCloud, Brain, FileText, Stethoscope]
const ARTICLE_IMAGES = [
  '/assets/blogs/insomnia.jpg',
  '/assets/blogs/vegetarian-recipes.jpg',
  '/assets/blogs/olympic-athlete.jpg',
]
const TRUST_ICONS = [
  { Icon: Lock, color: 'bg-[#58C995]/15 text-[#58C995]' },
  { Icon: Layers, color: 'bg-[#908BFA]/15 text-[#908BFA]' },
  { Icon: ShieldCheck, color: 'bg-[#F3BE73]/15 text-[#F3BE73]' },
]

const ILLUSTRATIVE_MARKERS = [
  { top: '32%', left: '34%', size: 22, label: 'F1' },
  { top: '26%', left: '52%', size: 18, label: 'F2' },
  { top: '46%', left: '62%', size: 20, label: 'F3' },
  { top: '58%', left: '48%', size: 16, label: 'F4' },
  { top: '52%', left: '28%', size: 19, label: 'F5' },
]

export function HomePage({ setActivePage }: HomePageProps) {
  const { t } = useTranslation()

  const steps = t('homeRedesign.steps', { returnObjects: true }) as Array<{
    number: string
    title: string
    description: string
  }>

  const eduArticles = t('homeRedesign.eduArticles', { returnObjects: true }) as Array<{
    category: string
    title: string
    description: string
    readTime: string
  }>

  const specialistHighlights = t('homeRedesign.specialistHighlights', {
    returnObjects: true,
  }) as Array<{
    role: string
    focus: string
    locations: string
  }>

  const trustCards = t('homeRedesign.trustCards', { returnObjects: true }) as Array<{
    title: string
    description: string
  }>

  return (
    <div className="w-full overflow-hidden bg-[#12111E] text-[#F4F0FA]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pt-24">
        <FloatingElements variant="mixed" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#302B43] bg-[#1C192B] px-4 py-1.5 text-xs font-semibold text-[#B8B1CC]">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#908BFA]" />
                <span>{t('homeRedesign.heroBadge')}</span>
              </div>

              <h1 className="font-heading text-3xl font-extrabold text-[#F4F0FA] sm:text-5xl lg:text-[3.25rem]">
                {t('homeRedesign.heroTitleBefore')}{' '}
                <span className="ovacare-gradient-text">
                  {t('homeRedesign.heroTitleHighlight')}
                </span>{' '}
                {t('homeRedesign.heroTitleAfter')}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8B1CC] sm:text-lg">
                {t('homeRedesign.heroSubtitle')}
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <GradientButton size="lg" onClick={() => setActivePage('scan')}>
                  {t('homeRedesign.startFreeAnalysis')}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </GradientButton>
                <GradientButton
                  variant="outline"
                  size="lg"
                  onClick={() => setActivePage('education')}
                >
                  {t('homeRedesign.learnAboutPcos')}
                </GradientButton>
              </div>

              {/* Trust Indicators */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#302B43]/80 pt-6 text-xs font-medium text-[#B8B1CC] sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <Lock className="h-4 w-4 shrink-0 text-[#58C995]" />
                  {t('homeRedesign.trustEncrypted')}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Trash2 className="h-4 w-4 shrink-0 text-[#908BFA]" />
                  {t('homeRedesign.trustDelete')}
                </span>
                <span className="inline-flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#F3BE73]" />
                  {t('homeRedesign.trustNotDiagnosis')}
                </span>
              </div>
            </motion.div>

            {/* Right Hero Visual Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl border border-[#302B43] bg-[#1C192B] p-5 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)] sm:p-6">
                <div
                  className="pointer-events-none absolute -inset-px -z-10 rounded-3xl opacity-40 blur-2xl"
                  style={{
                    background:
                      'linear-gradient(120deg, rgba(144,139,250,0.35), rgba(241,139,175,0.25))',
                  }}
                />

                {/* Card Top Bar */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-2.5 w-2.5 shrink-0 rounded-full bg-[#58C995]" />
                    <span className="text-xs font-semibold uppercase text-[#B8B1CC]">
                      {t('homeRedesign.previewTitle')}
                    </span>
                  </div>
                  <span className="rounded-full border border-[#908BFA]/35 bg-[#908BFA]/10 px-2.5 py-1 text-[11px] font-semibold text-[#908BFA]">
                    {t('homeRedesign.sampleOnly')}
                  </span>
                </div>

                {/* Ultrasound Visual Stage */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#302B43] bg-[#12111E]">
                  <img
                    src="/assets/test/infected/image10003.jpg"
                    alt={t('homeRedesign.previewTitle')}
                    className="h-full w-full object-cover opacity-55 contrast-125 grayscale"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 48% 45%, rgba(144,139,250,0.18), rgba(18,17,30,0.75) 75%)',
                    }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, #908BFA 1px, transparent 1px), linear-gradient(to bottom, #908BFA 1px, transparent 1px)',
                      backgroundSize: '36px 36px',
                    }}
                  />

                  {ILLUSTRATIVE_MARKERS.map((marker) => (
                    <motion.div
                      key={marker.label}
                      className="absolute flex items-center justify-center rounded-full border-2 border-[#F18BAF] bg-[#F18BAF]/15 shadow-[0_0_14px_rgba(241,139,175,0.45)]"
                      style={{
                        top: marker.top,
                        left: marker.left,
                        width: marker.size,
                        height: marker.size,
                      }}
                      animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <span className="sr-only">{marker.label}</span>
                    </motion.div>
                  ))}

                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-[#302B43] bg-[#12111E]/90 px-3 py-1.5 text-[11px] font-medium text-[#F4F0FA] backdrop-blur-md">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#F18BAF]" />
                    {t('homeRedesign.illustrativeMarkers')}
                  </div>
                </div>

                {/* Sample Report Status Footer */}
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#302B43] bg-[#242037]/80 p-3.5">
                    <div className="text-[11px] font-medium uppercase text-[#888197]">
                      {t('homeRedesign.sampleReportStatus')}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#F4F0FA]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#58C995]" />
                      <span>{t('homeRedesign.illustrativeSummaryReady')}</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#302B43] bg-[#242037]/80 p-3.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase text-[#888197]">
                      <span>{t('homeRedesign.visualReview')}</span>
                      <span className="text-[#908BFA]">Grad-CAM</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#12111E]">
                      <div className="ovacare-gradient-bg h-full w-4/5 rounded-full" />
                    </div>
                  </div>
                </div>

                <p className="mt-4 rounded-xl border border-[#302B43]/80 bg-[#171524] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#888197]">
                  <strong className="text-[#B8B1CC]">{t('homeRedesign.heroDisclaimerLabel')}</strong>{' '}
                  {t('homeRedesign.heroDisclaimerText')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS */}
      <section className="border-y border-[#302B43]/60 bg-[#171524] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase text-[#908BFA]">
              {t('homeRedesign.howItWorksEyebrow')}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#F4F0FA] sm:text-4xl">
              {t('homeRedesign.howItWorksTitle')}
            </h2>
            <p className="mt-3 text-base text-[#B8B1CC]">
              {t('homeRedesign.howItWorksSubtitle')}
            </p>
          </div>

          <div className="relative">
            <div
              className="pointer-events-none absolute left-[12%] right-[12%] top-12 hidden h-[2px] bg-[#302B43] md:block"
              aria-hidden="true"
            >
              <div className="ovacare-gradient-bg h-full w-full opacity-50" />
            </div>

            <div
              className="pointer-events-none absolute bottom-10 left-7 top-10 w-[2px] bg-[#302B43] md:hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-6">
              {steps.map((step, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length]
                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="relative pl-14 md:pl-0"
                  >
                    <div className="ovacare-gradient-bg absolute left-3 top-6 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-[#12111E] md:hidden">
                      {step.number}
                    </div>

                    <GlassCard className="h-full p-6" hover>
                      <div className="mb-5 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#302B43] bg-[#242037] text-[#908BFA]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="hidden rounded-full border border-[#302B43] bg-[#242037] px-3 py-1 font-heading text-xs font-bold text-[#F18BAF] md:inline-flex">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-[#F4F0FA]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#B8B1CC]">
                        {step.description}
                      </p>
                    </GlassCard>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SAMPLE AI REPORT PREVIEW */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase text-[#F18BAF]">
              {t('homeRedesign.reportPreviewEyebrow')}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#F4F0FA] sm:text-4xl">
              {t('homeRedesign.reportPreviewTitle')}
            </h2>
            <p className="mt-3 text-base text-[#B8B1CC]">
              {t('homeRedesign.reportPreviewSubtitle')}
            </p>
          </div>

          <GlassCard className="p-6 sm:p-8" glow>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#302B43] pb-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F3BE73]/35 bg-[#F3BE73]/10 px-3 py-1 text-xs font-semibold text-[#F3BE73]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{t('homeRedesign.reportPreviewBanner')}</span>
                </div>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#F4F0FA]">
                  {t('homeRedesign.reportPreviewCardTitle')}
                </h3>
              </div>
              <GradientButton size="sm" onClick={() => setActivePage('scan')}>
                {t('homeRedesign.tryWithYourScan')}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </GradientButton>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="grid grid-cols-2 gap-4 lg:col-span-5">
                <div className="rounded-2xl border border-[#302B43] bg-[#171524] p-3">
                  <div className="mb-2 text-[11px] font-semibold uppercase text-[#888197]">
                    {t('homeRedesign.originalScanSample')}
                  </div>
                  <div className="aspect-square overflow-hidden rounded-xl bg-[#12111E]">
                    <img
                      src="/assets/test/infected/image10004.jpg"
                      alt={t('homeRedesign.originalScanSample')}
                      className="h-full w-full object-cover opacity-80 grayscale"
                    />
                  </div>
                </div>
                <div className="rounded-2xl border border-[#302B43] bg-[#171524] p-3">
                  <div className="mb-2 text-[11px] font-semibold uppercase text-[#908BFA]">
                    {t('homeRedesign.gradCamAttention')}
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-[#12111E]">
                    <img
                      src="/assets/test/infected/image10004.jpg"
                      alt={t('homeRedesign.gradCamAttention')}
                      className="h-full w-full object-cover opacity-75 grayscale"
                    />
                    <div
                      className="absolute inset-0 mix-blend-screen"
                      style={{
                        background:
                          'radial-gradient(circle at 52% 48%, rgba(241,139,175,0.65) 0%, rgba(144,139,250,0.35) 45%, transparent 72%)',
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-7">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#302B43] bg-[#242037] p-4">
                    <div className="text-xs text-[#888197]">
                      {t('homeRedesign.illustrativePatternLabel')}
                    </div>
                    <div className="mt-1 font-heading text-base font-bold text-[#F4F0FA]">
                      {t('homeRedesign.illustrativePatternValue')}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#302B43] bg-[#242037] p-4">
                    <div className="text-xs text-[#888197]">
                      {t('homeRedesign.follicleEstimateLabel')}
                    </div>
                    <div className="mt-1 font-heading text-base font-bold text-[#908BFA]">
                      {t('homeRedesign.follicleEstimateValue')}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#302B43] bg-[#242037] p-4">
                    <div className="text-xs text-[#888197]">
                      {t('homeRedesign.morphologyNoteLabel')}
                    </div>
                    <div className="mt-1 font-heading text-base font-bold text-[#F18BAF]">
                      {t('homeRedesign.morphologyNoteValue')}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#302B43] bg-[#171524] p-4">
                  <h4 className="text-xs font-semibold uppercase text-[#908BFA]">
                    {t('homeRedesign.plainLanguageTitle')}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B8B1CC]">
                    {t('homeRedesign.plainLanguageBody')}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#302B43] bg-[#171524] p-4">
                    <h4 className="text-xs font-semibold uppercase text-[#F3BE73]">
                      {t('homeRedesign.limitationsTitle')}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B8B1CC]">
                      {t('homeRedesign.limitationsBody')}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#302B43] bg-[#171524] p-4">
                    <h4 className="text-xs font-semibold uppercase text-[#58C995]">
                      {t('homeRedesign.nextStepsTitle')}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B8B1CC]">
                      {t('homeRedesign.nextStepsBody')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* 4. WHY CHOOSE OVACARE — BENTO GRID */}
      <section className="border-y border-[#302B43]/60 bg-[#171524] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase text-[#908BFA]">
              {t('homeRedesign.bentoEyebrow')}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#F4F0FA] sm:text-4xl">
              {t('homeRedesign.bentoTitle')}
            </h2>
            <p className="mt-3 text-base text-[#B8B1CC]">
              {t('homeRedesign.bentoSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <GlassCard className="p-7 md:col-span-7" hover glow>
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#908BFA]/30 bg-[#908BFA]/15 text-[#908BFA]">
                    <Brain className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#F4F0FA]">
                    {t('homeRedesign.bentoScanTitle')}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#B8B1CC]">
                    {t('homeRedesign.bentoScanDesc')}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['EfficientNetB4', 'Grad-CAM', 'OpenCV'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#302B43] bg-[#242037] px-3 py-1 text-xs font-medium text-[#B8B1CC]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-7 md:col-span-5" hover>
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F18BAF]/30 bg-[#F18BAF]/15 text-[#F18BAF]">
                    <Eye className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#F4F0FA]">
                    {t('homeRedesign.bentoReportsTitle')}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8B1CC]">
                    {t('homeRedesign.bentoReportsDesc')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage('scan')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#908BFA] transition hover:text-[#F18BAF]"
                >
                  {t('homeRedesign.bentoReportsCta')} <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </GlassCard>

            <GlassCard className="p-7 md:col-span-5" hover>
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#B18CF5]/30 bg-[#B18CF5]/15 text-[#B18CF5]">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#F4F0FA]">
                    {t('homeRedesign.bentoEduTitle')}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8B1CC]">
                    {t('homeRedesign.bentoEduDesc')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage('education')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B18CF5] transition hover:text-[#F18BAF]"
                >
                  {t('homeRedesign.bentoEduCta')} <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </GlassCard>

            <GlassCard className="p-7 md:col-span-7" hover elevated>
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#58C995]/30 bg-[#58C995]/15 text-[#58C995]">
                    <Stethoscope className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#F4F0FA]">
                    {t('homeRedesign.bentoDoctorsTitle')}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#B8B1CC]">
                    {t('homeRedesign.bentoDoctorsDesc')}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#302B43] pt-4">
                  <span className="text-xs text-[#888197]">
                    {t('homeRedesign.bentoDoctorsMeta')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePage('doctors')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#58C995] transition hover:brightness-110"
                  >
                    {t('homeRedesign.bentoDoctorsCta')} <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* 5. EDUCATION PREVIEW */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase text-[#908BFA]">
                {t('homeRedesign.eduPreviewEyebrow')}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#F4F0FA] sm:text-4xl">
                {t('homeRedesign.eduPreviewTitle')}
              </h2>
            </div>
            <GradientButton
              variant="outline"
              size="sm"
              onClick={() => setActivePage('education')}
            >
              {t('homeRedesign.exploreAllArticles')}
              <ArrowRight className="h-4 w-4 shrink-0" />
            </GradientButton>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {eduArticles.map((article, idx) => (
              <GlassCard
                key={idx}
                className="group flex flex-col overflow-hidden"
                hover
                onClick={() => setActivePage('education')}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171524]">
                  <img
                    src={ARTICLE_IMAGES[idx % ARTICLE_IMAGES.length]}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C192B] via-[#1C192B]/20 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-[#908BFA]/35 bg-[#12111E]/85 px-3 py-1 text-[11px] font-semibold text-[#908BFA] backdrop-blur-md">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#F4F0FA] transition-colors group-hover:text-[#908BFA]">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B8B1CC]">
                      {article.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#302B43] pt-4 text-xs text-[#888197]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#908BFA]" />
                      {article.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#F4F0FA]">
                      {t('homeRedesign.readGuide')} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DOCTOR PREVIEW */}
      <section className="border-y border-[#302B43]/60 bg-[#171524] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase text-[#F18BAF]">
                {t('homeRedesign.doctorPreviewEyebrow')}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-bold text-[#F4F0FA] sm:text-4xl">
                {t('homeRedesign.doctorPreviewTitle')}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#B8B1CC]">
                {t('homeRedesign.doctorPreviewDesc')}
              </p>
              <div className="mt-7">
                <GradientButton size="md" onClick={() => setActivePage('doctors')}>
                  {t('homeRedesign.browseDirectory')}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </GradientButton>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              {specialistHighlights.map((item, idx) => (
                <GlassCard
                  key={idx}
                  className="p-5"
                  hover
                  onClick={() => setActivePage('doctors')}
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#302B43] bg-[#242037] text-[#908BFA]">
                    <Stethoscope className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#F4F0FA]">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B8B1CC]">
                    {item.focus}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-[#888197]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F18BAF]" />
                    <span>{item.locations}</span>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRUST & PRIVACY */}
      <section id="trust-privacy" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase text-[#58C995]">
              {t('homeRedesign.trustEyebrow')}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#F4F0FA] sm:text-4xl">
              {t('homeRedesign.trustTitle')}
            </h2>
            <p className="mt-3 text-base text-[#B8B1CC]">
              {t('homeRedesign.trustSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {trustCards.map((card, idx) => {
              const { Icon, color } = TRUST_ICONS[idx % TRUST_ICONS.length]
              return (
                <GlassCard key={idx} className="p-6">
                  <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#F4F0FA]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8B1CC]">
                    {card.description}
                  </p>
                </GlassCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="pb-24 pt-6">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#302B43] bg-[#1C192B] px-6 py-14 text-center shadow-ovacare-card sm:px-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  'radial-gradient(circle at top center, rgba(144,139,250,0.28), transparent 60%), radial-gradient(circle at bottom right, rgba(241,139,175,0.18), transparent 55%)',
              }}
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold text-[#F4F0FA] sm:text-4xl">
                {t('homeRedesign.finalCtaTitle')}
              </h2>
              <p className="mt-4 text-base text-[#B8B1CC]">
                {t('homeRedesign.finalCtaSubtitle')}
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
                <GradientButton size="lg" onClick={() => setActivePage('scan')}>
                  {t('homeRedesign.startFreeAnalysis')}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </GradientButton>
                <GradientButton
                  variant="outline"
                  size="lg"
                  onClick={() => setActivePage('doctors')}
                >
                  <BookOpen className="h-4 w-4 shrink-0" />
                  {t('homeRedesign.finalCtaSecondary')}
                </GradientButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
