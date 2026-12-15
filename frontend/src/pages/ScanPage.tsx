import React, { useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  FileImage,
  Trash2,
  Download,
  Brain,
  Activity,
  BarChart3,
  Loader2,
  ShieldCheck,
  RefreshCw,
  ArrowRight,
  Lock,
  Sparkles,
  FileCheck2,
} from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';
import { FloatingElements } from '../components/FloatingElements';
import { downloadScanReportPdf, ScanReportData } from '../utils/scanReportPdf';
import { formatFileSizeMB, formatLocalizedNumber } from '../utils/formatters';

const FLASK_API = process.env.REACT_APP_FLASK_API || 'http://127.0.0.1:5001';
const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

interface ScanPageProps {
  setActivePage: (page: string) => void;
}

interface ScanResults {
  confidence: number;
  diagnosis: string;
  severity: string;
  follicleCount: number;
  follicleCountReliable?: boolean;
  avgFollicleSize?: number;
  follicleDistribution?: string;
  recommendations: string[];
  visualization?: {
    layerName?: string;
    heatmapImageDataUrl?: string;
    overlayImageDataUrl?: string;
  } | null;
  technicalDetails: {
    follicleSize: string;
    ovarianVolume: string;
    morphology?: string;
    modelUsed?: string;
    error?: string;
  };
}

const INFO_ICONS = [
  { Icon: ShieldCheck, color: 'text-[#58C995] bg-[#58C995]/15' },
  { Icon: Brain, color: 'text-[#908BFA] bg-[#908BFA]/15' },
  { Icon: Activity, color: 'text-[#F18BAF] bg-[#F18BAF]/15' },
];

export function ScanPage({ setActivePage }: ScanPageProps) {
  const { t, i18n } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<ScanResults | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfDownloaded, setPdfDownloaded] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const lang = i18n.resolvedLanguage || i18n.language || 'en';
  const currentStep = results ? (pdfDownloaded ? 4 : 3) : analyzing ? 2 : uploadedFile ? 1 : 0;

  const journeySteps = [
    { id: 0, label: t('scanRedesign.steps.upload') },
    { id: 1, label: t('scanRedesign.steps.validate') },
    { id: 2, label: t('scanRedesign.steps.analyze') },
    { id: 3, label: t('scanRedesign.steps.report') },
  ];

  const analyzingSteps = t('scanRedesign.analyzingSteps', {
    returnObjects: true,
  }) as string[];

  const infoCards = t('scanRedesign.infoCards', { returnObjects: true }) as Array<{
    title: string;
    desc: string;
  }>;

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleFileSelect = useCallback(
    (file: File) => {
      setActionError(null);
      setActionMessage(null);

      if (!file.type.startsWith('image/')) {
        setActionError(t('scanRedesign.errUnsupportedType'));
        return;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        setActionError(
          t('scanRedesign.errFileTooLarge', {
            size: formatFileSizeMB(file.size, lang),
            max: MAX_FILE_SIZE_MB,
          })
        );
        return;
      }

      setUploadedFile(file);
      setPdfDownloaded(false);
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(file);
    },
    [lang, t]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      const files = e.dataTransfer.files;
      if (files?.[0]) {
        handleFileSelect(files[0]);
      }
    },
    [handleFileSelect]
  );

  const runAnalysis = async () => {
    if (!uploadedFile) return;

    setAnalyzing(true);
    setPdfDownloaded(false);
    setActionError(null);
    setActionMessage(null);

    try {
      const formData = new FormData();
      formData.append('scan', uploadedFile);

      const response = await fetch(`${FLASK_API}/api/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errBody = await response.json().catch(() => null);
        throw new Error(errBody?.error || `HTTP ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        const realResults: ScanResults = {
          confidence: data.analysis.confidence,
          diagnosis: data.analysis.diagnosis,
          severity: data.analysis.severity,
          follicleCount: data.analysis.follicleCount,
          follicleCountReliable: data.analysis.follicleCountReliable !== false,
          avgFollicleSize: data.analysis.avgFollicleSize,
          follicleDistribution: data.analysis.follicleDistribution,
          visualization: data.analysis.visualization || null,
          recommendations: data.analysis.recommendations || [
            'Consult with a specialist for further clinical evaluation',
            'Consider hormonal blood testing if recommended by your clinician',
            'Share this visual summary alongside your original ultrasound',
            'Follow up with regular monitoring as advised by your doctor',
          ],
          technicalDetails: {
            follicleSize: data.analysis.avgFollicleSize
              ? `~${data.analysis.avgFollicleSize} mm`
              : data.analysis.follicleCount > 12
                ? '2-9mm'
                : '5-12mm',
            ovarianVolume: 'Estimated from ultrasound analysis',
            morphology:
              data.analysis.follicleDistribution ||
              (data.analysis.diagnosis.includes('PCOS')
                ? 'Polycystic pattern indicators noted'
                : 'Typical ovarian structure'),
            modelUsed: 'EfficientNetB4 + OpenCV Contour Detection',
          },
        };

        setResults(realResults);
      } else {
        throw new Error(data.error || 'Analysis failed');
      }
    } catch (error) {
      console.error(`Analysis error (${FLASK_API}/api/upload):`, error);
      const rawMessage = error instanceof Error ? error.message : 'Unknown error';
      const isLocalFallbackInProd =
        window.location.hostname !== 'localhost' &&
        window.location.hostname !== '127.0.0.1' &&
        FLASK_API.includes('127.0.0.1');
      const errorMessage = isLocalFallbackInProd
        ? 'Backend URL not configured (REACT_APP_FLASK_API missing at build time)'
        : rawMessage;
      setActionError(t('scanRedesign.errAnalysisFailed', { error: errorMessage }));
      setResults(null);
    } finally {
      setAnalyzing(false);
    }
  };

  const reset = () => {
    setUploadedFile(null);
    setPreview(null);
    setResults(null);
    setAnalyzing(false);
    setPdfDownloaded(false);
    setActionMessage(null);
    setActionError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const buildReportData = (): ScanReportData | null => {
    if (!results) return null;

    return {
      diagnosis: results.diagnosis,
      confidence: results.confidence,
      severity: results.severity,
      follicleCount: results.follicleCount,
      recommendations: results.recommendations,
      technicalDetails: results.technicalDetails,
      scanImageDataUrl: preview,
      gradCamImageDataUrl: results.visualization?.overlayImageDataUrl || null,
      fileName: uploadedFile?.name,
    };
  };

  const handleDownloadPdf = async () => {
    const reportData = buildReportData();
    if (!reportData) return;

    setDownloadingPdf(true);
    setActionError(null);
    try {
      await downloadScanReportPdf(reportData);
      setPdfDownloaded(true);
      setActionMessage(t('scanRedesign.pdfSuccess'));
    } catch (error) {
      console.error('PDF download error:', error);
      setActionError(t('scanRedesign.pdfFailed'));
    } finally {
      setDownloadingPdf(false);
    }
  };

  const Stepper = () => (
    <div className="mx-auto mb-10 max-w-2xl">
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {journeySteps.map((step) => {
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          return (
            <div key={step.id} className="flex flex-col items-center gap-2 text-center">
              <div className="flex w-full items-center">
                <div
                  className={`h-[2px] flex-1 ${
                    step.id === 0
                      ? 'bg-transparent'
                      : currentStep >= step.id
                        ? 'bg-[#908BFA]'
                        : 'bg-[#302B43]'
                  }`}
                />
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    isCompleted
                      ? 'bg-[#58C995] text-[#12111E]'
                      : isCurrent
                        ? 'ovacare-gradient-bg text-[#12111E] shadow-[0_0_16px_rgba(144,139,250,0.45)]'
                        : 'border border-[#302B43] bg-[#1C192B] text-[#888197]'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : step.id + 1}
                </div>
                <div
                  className={`h-[2px] flex-1 ${
                    step.id === journeySteps.length - 1
                      ? 'bg-transparent'
                      : currentStep > step.id
                        ? 'bg-[#908BFA]'
                        : 'bg-[#302B43]'
                  }`}
                />
              </div>
              <span
                className={`text-[11px] font-semibold ${
                  isCurrent ? 'text-[#F4F0FA]' : isCompleted ? 'text-[#58C995]' : 'text-[#888197]'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="relative min-h-[85vh] overflow-hidden bg-[#12111E] py-14 sm:py-20">
      <FloatingElements variant="purple" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Stepper />

        {/* REPORT VIEW */}
        {results ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#58C995]/35 bg-[#58C995]/10 px-4 py-1.5 text-xs font-semibold text-[#58C995]">
                <CheckCircle2 className="h-4 w-4" />
                {t('scanRedesign.completeBadge')}
              </div>
              <h1 className="font-heading text-3xl font-extrabold text-[#F4F0FA] sm:text-4xl">
                {t('scanRedesign.reportTitle')}
              </h1>
              <p className="mt-2 text-base text-[#B8B1CC]">{t('scanRedesign.reportSubtitle')}</p>
            </div>

            {/* Medical Disclaimer Banner */}
            <div className="flex items-start gap-3 rounded-2xl border border-[#F3BE73]/35 bg-[#F3BE73]/10 p-4 text-sm text-[#F4F0FA]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F3BE73]" />
              <p className="leading-relaxed text-[#B8B1CC]">
                <strong className="text-[#F3BE73]">{t('scanRedesign.disclaimerLabel')}</strong>{' '}
                {t('scanRedesign.disclaimerBody')}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <GlassCard className="p-6 lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-heading text-lg font-bold text-[#F4F0FA]">
                    {t('scanRedesign.visualCardTitle')}
                  </h2>
                  {results.visualization?.layerName && (
                    <span className="rounded-full border border-[#302B43] bg-[#242037] px-2.5 py-1 text-[11px] font-medium text-[#B8B1CC]">
                      {t('scanRedesign.layerLabel')}: {results.visualization.layerName}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#302B43] bg-[#171524] p-3">
                    <div className="mb-2 text-xs font-semibold uppercase text-[#888197]">
                      {t('scanRedesign.originalScan')}
                    </div>
                    <div className="aspect-square overflow-hidden rounded-lg bg-[#12111E]">
                      {preview && (
                        <img
                          src={preview}
                          alt={t('scanRedesign.originalScan')}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#302B43] bg-[#171524] p-3">
                    <div className="mb-2 text-xs font-semibold uppercase text-[#908BFA]">
                      {t('scanRedesign.gradCamOverlay')}
                    </div>
                    <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-[#12111E]">
                      {results.visualization?.overlayImageDataUrl ? (
                        <img
                          src={results.visualization.overlayImageDataUrl}
                          alt={t('scanRedesign.gradCamOverlay')}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="p-4 text-center text-xs text-[#888197]">
                          {t('scanRedesign.gradCamUnavailable')}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="flex flex-col justify-between p-6 lg:col-span-5" glow>
                <div>
                  <div className="mb-5 flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        results.diagnosis.includes('PCOS')
                          ? 'bg-[#F3BE73]/15 text-[#F3BE73]'
                          : 'bg-[#58C995]/15 text-[#58C995]'
                      }`}
                    >
                      {results.diagnosis.includes('PCOS') ? (
                        <AlertCircle className="h-6 w-6" />
                      ) : (
                        <CheckCircle2 className="h-6 w-6" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase text-[#888197]">
                        {t('scanRedesign.patternAssessment')}
                      </div>
                      <h3 className="font-heading text-xl font-bold text-[#F4F0FA]">
                        {results.diagnosis}
                      </h3>
                    </div>
                  </div>

                  <div className="mb-5 rounded-xl border border-[#302B43] bg-[#242037] p-4">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#B8B1CC]">
                        {t('scan.resultsSection.confidenceLabel')}
                      </span>
                      <span className="font-heading text-base font-bold text-[#908BFA]">
                        {formatLocalizedNumber(results.confidence, lang)}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#12111E]">
                      <div
                        className="ovacare-gradient-bg h-full rounded-full transition-all duration-700"
                        style={{ width: `${Math.min(100, Math.max(0, results.confidence))}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[#302B43] bg-[#171524] p-4">
                      <div className="text-xs text-[#888197]">
                        {t('scan.resultsSection.severityLabel')}
                      </div>
                      <div className="mt-1 font-heading text-lg font-bold text-[#F3BE73]">
                        {results.severity}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#302B43] bg-[#171524] p-4">
                      <div className="text-xs text-[#888197]">
                        {t('scan.resultsSection.follicleCountLabel')}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="font-heading text-lg font-bold text-[#908BFA]">
                          {formatLocalizedNumber(results.follicleCount, lang)}
                        </span>
                        {results.follicleCountReliable === false && (
                          <span
                            title={t('scanRedesign.estimatedTooltip')}
                            className="cursor-help rounded-full border border-[#F3BE73]/40 bg-[#F3BE73]/15 px-2 py-0.5 text-[10px] font-semibold text-[#F3BE73]"
                          >
                            {t('scanRedesign.estimatedBadge')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#302B43] pt-5">
                  <GradientButton
                    className="w-full"
                    onClick={handleDownloadPdf}
                    disabled={downloadingPdf}
                  >
                    {downloadingPdf ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                    {t('scan.reportActions.downloadPdf')}
                  </GradientButton>
                </div>
              </GlassCard>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <GlassCard className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#908BFA]/15 text-[#908BFA]">
                    <Brain className="h-5 w-5" />
                  </div>
                  <h4 className="font-heading font-bold text-[#F4F0FA]">
                    {t('scan.technicalDetails.title')}
                  </h4>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-2 border-b border-[#302B43]/70 pb-2">
                    <span className="text-[#888197]">
                      {t('scan.technicalDetails.follicleSize')}
                    </span>
                    <span className="text-right font-medium text-[#F4F0FA]">
                      {results.technicalDetails.follicleSize}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#302B43]/70 pb-2">
                    <span className="text-[#888197]">
                      {t('scan.technicalDetails.ovarianVolume')}
                    </span>
                    <span className="text-right font-medium text-[#F4F0FA]">
                      {results.technicalDetails.ovarianVolume}
                    </span>
                  </div>
                  <p className="pt-1 text-xs leading-relaxed text-[#B8B1CC]">
                    {results.technicalDetails.morphology}
                  </p>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F18BAF]/15 text-[#F18BAF]">
                    <Activity className="h-5 w-5" />
                  </div>
                  <h4 className="font-heading font-bold text-[#F4F0FA]">
                    {t('scan.nextSteps.title')}
                  </h4>
                </div>
                <ul className="space-y-2.5 text-sm text-[#B8B1CC]">
                  {results.recommendations.slice(0, 4).map((rec, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F18BAF]" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#58C995]/15 text-[#58C995]">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <h4 className="font-heading font-bold text-[#F4F0FA]">
                    {t('scanRedesign.nextActions')}
                  </h4>
                </div>
                <div className="space-y-3">
                  <GradientButton
                    size="sm"
                    className="w-full"
                    onClick={() => setActivePage('doctors')}
                  >
                    {t('scan.resultsSection.findSpecialist')}
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </GradientButton>
                  <GradientButton
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => setActivePage('education')}
                  >
                    {t('scan.resultsSection.learnAboutPcos')}
                  </GradientButton>
                  <GradientButton variant="ghost" size="sm" className="w-full" onClick={reset}>
                    <RefreshCw className="h-4 w-4 shrink-0" />
                    {t('scan.resultsSection.uploadNewScan')}
                  </GradientButton>
                </div>
              </GlassCard>
            </div>

            {(actionMessage || actionError) && (
              <div
                className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                  actionError
                    ? 'border-[#F17F91]/40 bg-[#F17F91]/10 text-[#F17F91]'
                    : 'border-[#58C995]/40 bg-[#58C995]/10 text-[#58C995]'
                }`}
              >
                {actionError ? (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                )}
                <span>{actionError || actionMessage}</span>
              </div>
            )}
          </motion.div>
        ) : analyzing ? (
          /* ANALYZING STATE */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mx-auto max-w-2xl"
          >
            <GlassCard className="p-8 text-center sm:p-12" elevated glow>
              <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center">
                <div className="ovacare-gradient-bg flex h-20 w-20 items-center justify-center rounded-2xl shadow-ovacare-glow">
                  <Loader2 className="h-9 w-9 animate-spin text-[#12111E]" />
                </div>
              </div>

              <h2 className="font-heading text-2xl font-bold text-[#F4F0FA]">
                {t('scanRedesign.analyzingTitle')}
              </h2>
              <p className="mt-2 text-sm text-[#B8B1CC]">{t('scanRedesign.analyzingDesc')}</p>

              <div className="mt-8 space-y-3 text-left">
                {analyzingSteps.map((label, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-xl border border-[#302B43] bg-[#1C192B] px-4 py-3 text-sm text-[#B8B1CC]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#908BFA]/15 text-xs font-bold text-[#908BFA]">
                      {idx + 1}
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ) : (
          /* UPLOAD / VALIDATE WORKSPACE */
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-4xl"
          >
            <div className="mb-10 text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#302B43] bg-[#1C192B] px-4 py-1.5 text-xs font-semibold text-[#908BFA]">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>{t('scanRedesign.workspaceBadge')}</span>
              </div>
              <h1 className="font-heading text-3xl font-extrabold text-[#F4F0FA] sm:text-4xl">
                {t('scan.pageTitle')}
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-base text-[#B8B1CC]">
                {t('scan.pageSubtitle')}
              </p>
            </div>

            {(actionMessage || actionError) && (
              <div
                className={`mb-6 flex items-start justify-between gap-3 rounded-2xl border px-4 py-3.5 text-sm ${
                  actionError
                    ? 'border-[#F17F91]/40 bg-[#F17F91]/10 text-[#F17F91]'
                    : 'border-[#58C995]/40 bg-[#58C995]/10 text-[#58C995]'
                }`}
                role="alert"
              >
                <div className="flex items-start gap-2.5">
                  {actionError ? (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  )}
                  <span>{actionError || actionMessage}</span>
                </div>
                {uploadedFile && actionError && (
                  <button
                    type="button"
                    onClick={runAnalysis}
                    className="shrink-0 rounded-lg border border-[#F17F91]/40 px-3 py-1 text-xs font-semibold text-[#F4F0FA] hover:bg-[#F17F91]/20"
                  >
                    {t('scanRedesign.retry')}
                  </button>
                )}
              </div>
            )}

            {!uploadedFile ? (
              <GlassCard className="p-6 sm:p-8" elevated>
                <div
                  className={`relative rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-200 sm:p-14 ${
                    dragActive
                      ? 'border-[#908BFA] bg-[#908BFA]/10'
                      : 'border-[#302B43] bg-[#171524]/70 hover:border-[#908BFA]/60 hover:bg-[#1C192B]'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    aria-label={t('scan.uploadSection.uploadTitle')}
                  />

                  <div className="mx-auto max-w-md space-y-5">
                    <div className="ovacare-gradient-bg mx-auto flex h-16 w-16 items-center justify-center rounded-2xl shadow-ovacare-glow">
                      <Upload className="h-8 w-8 text-[#12111E]" />
                    </div>

                    <div>
                      <h2 className="font-heading text-xl font-bold text-[#F4F0FA]">
                        {t('scan.uploadSection.uploadTitle')}
                      </h2>
                      <p className="mt-1.5 text-sm text-[#B8B1CC]">
                        {t('scan.uploadSection.dragInstruction')}
                      </p>
                    </div>

                    <div className="pt-1">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#908BFA]/40 bg-[#242037] px-5 py-2 text-sm font-semibold text-[#F4F0FA]">
                        {t('scanRedesign.browseFiles')}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-[#888197]">
                      {['JPG / JPEG', 'PNG', 'WebP', t('scanRedesign.maxSizeBadge')].map((fmt) => (
                        <span
                          key={fmt}
                          className="rounded-full border border-[#302B43] bg-[#1C192B] px-3 py-1"
                        >
                          {fmt}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#302B43] bg-[#1C192B] px-4 py-3 text-xs text-[#B8B1CC]">
                  <span className="inline-flex items-center gap-2">
                    <Lock className="h-4 w-4 shrink-0 text-[#58C995]" />
                    {t('scanRedesign.privacyBar')}
                  </span>
                  <span className="text-[#888197]">{t('scanRedesign.processedBy')}</span>
                </div>
              </GlassCard>
            ) : (
              /* VALIDATE & PREVIEW STATE */
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <GlassCard className="p-6 lg:col-span-6" elevated>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FileCheck2 className="h-5 w-5 shrink-0 text-[#58C995]" />
                      <h3 className="font-heading font-bold text-[#F4F0FA]">
                        {t('scan.uploadSection.previewLabel')}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-lg border border-[#302B43] bg-[#1C192B] px-3 py-1.5 text-xs font-medium text-[#B8B1CC] transition hover:border-[#908BFA]/50 hover:text-[#F4F0FA]"
                      >
                        {t('scanRedesign.replace')}
                      </button>
                      <button
                        type="button"
                        onClick={reset}
                        aria-label={t('scanRedesign.removeScan')}
                        className="rounded-lg border border-[#F17F91]/30 bg-[#F17F91]/10 p-1.5 text-[#F17F91] transition hover:bg-[#F17F91]/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                    className="hidden"
                  />

                  <div className="mb-4 aspect-square overflow-hidden rounded-xl border border-[#302B43] bg-[#12111E]">
                    {preview && (
                      <img
                        src={preview}
                        alt={t('scan.uploadSection.previewLabel')}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#302B43] bg-[#171524] px-3.5 py-2.5 text-xs text-[#B8B1CC]">
                    <span className="flex items-center gap-2 truncate">
                      <FileImage className="h-4 w-4 shrink-0 text-[#908BFA]" />
                      <span className="truncate">{uploadedFile.name}</span>
                    </span>
                    <span className="shrink-0 text-[#888197]">
                      {formatFileSizeMB(uploadedFile.size, lang)} MB
                    </span>
                  </div>
                </GlassCard>

                <GlassCard className="flex flex-col justify-between p-6 lg:col-span-6">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#F4F0FA]">
                      {t('scanRedesign.readyTitle')}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B8B1CC]">
                      {t('scanRedesign.readyDesc')}
                    </p>

                    <div className="mt-6 space-y-3">
                      <div className="rounded-xl border border-[#908BFA]/35 bg-[#242037] p-4">
                        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F4F0FA]">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#908BFA]" />
                          {t('scan.analysisOptions.standard.name')}
                        </div>
                        <p className="mt-1.5 pl-6 text-xs leading-relaxed text-[#B8B1CC]">
                          {t('scan.analysisOptions.standard.description')}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#302B43] bg-[#171524] p-4 text-xs leading-relaxed text-[#888197]">
                        <strong className="text-[#B8B1CC]">
                          {t('scanRedesign.clinicalNoteLabel')}
                        </strong>{' '}
                        {t('scanRedesign.clinicalNoteBody')}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    <GradientButton size="lg" className="w-full" onClick={runAnalysis}>
                      <Brain className="h-5 w-5 shrink-0" />
                      {t('scan.analysisOptions.startAnalysis')}
                    </GradientButton>
                    <GradientButton variant="ghost" size="sm" className="w-full" onClick={reset}>
                      {t('scanRedesign.chooseDifferent')}
                    </GradientButton>
                  </div>
                </GlassCard>
              </div>
            )}

            {/* Supporting Info Cards */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {infoCards.map((item, idx) => {
                const { Icon, color } = INFO_ICONS[idx % INFO_ICONS.length];
                return (
                  <GlassCard key={idx} className="p-5">
                    <div
                      className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-heading text-base font-bold text-[#F4F0FA]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B8B1CC]">{item.desc}</p>
                  </GlassCard>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
