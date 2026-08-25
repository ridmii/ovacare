import React, { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Upload,
  CheckCircle,
  AlertCircle,
  FileImage,
  Trash2,
  Download,
  Eye,
  Brain,
  Activity,
  BarChart3,
  Clock,
  Loader2,
  Search,
} from 'lucide-react'
import { GlassCard } from '../components/GlassCard'

const FLASK_API = process.env.REACT_APP_FLASK_API || 'http://127.0.0.1:5001'
import { GradientButton } from '../components/GradientButton'
import {
  downloadScanReportPdf,
  ScanReportData,
} from '../utils/scanReportPdf'

interface ScanPageProps {
  setActivePage: (page: string) => void
}

interface ScanResults {
  confidence: number
  diagnosis: string
  severity: string
  follicleCount: number
  follicleCountReliable?: boolean
  avgFollicleSize?: number
  follicleDistribution?: string
  recommendations: string[]
  visualization?: {
    layerName?: string
    heatmapImageDataUrl?: string
    overlayImageDataUrl?: string
  } | null
  technicalDetails: {
    follicleSize: string
    ovarianVolume: string
    morphology?: string
    modelUsed?: string
    error?: string
  }
}

export function ScanPage({ setActivePage }: ScanPageProps) {
  const { t } = useTranslation()
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [results, setResults] = useState<ScanResults | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [downloadingPdf, setDownloadingPdf] = useState(false)
  const [actionMessage, setActionMessage] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files?.[0]) {
      handleFileSelect(files[0])
    }
  }, [])

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setUploadedFile(file)
      setActionError(null)
      setActionMessage(null)
      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  const simulateAnalysis = async () => {
    if (!uploadedFile) return;
    
    setAnalyzing(true)
    
    try {
      // Create FormData for file upload
      const formData = new FormData()
      formData.append('scan', uploadedFile)

      // Call the Flask backend API
      const response = await fetch(`${FLASK_API}/api/upload`, {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header - let browser set it with boundary for FormData
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      if (data.success) {
        // Use real AI results from trained model
        const realResults = {
          confidence: data.analysis.confidence,
          diagnosis: data.analysis.diagnosis,
          severity: data.analysis.severity,
          follicleCount: data.analysis.follicleCount,
          follicleCountReliable: data.analysis.follicleCountReliable !== false,
          avgFollicleSize: data.analysis.avgFollicleSize,
          follicleDistribution: data.analysis.follicleDistribution,
          visualization: data.analysis.visualization || null,
          recommendations: data.analysis.recommendations || [
            'Consult with a specialist for further evaluation',
            'Consider hormonal testing if needed',
            'Follow medical professional guidance',
            'Regular monitoring as recommended by doctor',
          ],
          technicalDetails: {
            follicleSize: data.analysis.avgFollicleSize
              ? `~${data.analysis.avgFollicleSize} mm avg diameter`
              : data.analysis.follicleCount > 12 ? '2-9mm (multiple)' : '5-12mm (normal)',
            ovarianVolume: 'Estimated from ultrasound analysis',
            morphology: data.analysis.follicleDistribution
              || (data.analysis.diagnosis.includes('PCOS') ? 'Polycystic pattern detected' : 'Normal ovarian structure'),
            modelUsed: 'EfficientNetB4 + OpenCV Contour Detection',
          },
        }

        setResults(realResults)
      } else {
        throw new Error(data.error || 'Analysis failed')
      }
    } catch (error) {
      console.error('Analysis error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      setActionError(`Analysis failed: ${errorMessage}. Please try again with a clearer ultrasound image or contact support if the issue persists.`)
      setResults(null)
    } finally {
      setAnalyzing(false)
    }
  }

  const reset = () => {
    setUploadedFile(null)
    setPreview(null)
    setResults(null)
    setAnalyzing(false)
    setActionMessage(null)
    setActionError(null)
  }

  const buildReportData = (): ScanReportData | null => {
    if (!results) return null

    const originalScanImage = preview
    const gradCamOverlayImage = results.visualization?.overlayImageDataUrl || null

    return {
      diagnosis: results.diagnosis,
      confidence: results.confidence,
      severity: results.severity,
      follicleCount: results.follicleCount,
      recommendations: results.recommendations,
      technicalDetails: results.technicalDetails,
      scanImageDataUrl: originalScanImage,
      gradCamImageDataUrl: gradCamOverlayImage,
      fileName: uploadedFile?.name,
    }
  }

  const handleDownloadPdf = async () => {
    const reportData = buildReportData()
    if (!reportData) return

    setDownloadingPdf(true)
    setActionError(null)
    try {
      await downloadScanReportPdf(reportData)
      setActionMessage('PDF report downloaded successfully.')
    } catch (error) {
      console.error('PDF download error:', error)
      setActionError('Failed to generate PDF report. Please try again.')
    } finally {
      setDownloadingPdf(false)
    }
  }

  if (results) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-ovacare-navy mb-4 flex items-center justify-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-500" />
              Analysis Complete
            </h1>
            <p className="text-lg text-ovacare-gray">
              Here are your AI-powered scan results
            </p>
          </div>

          {/* Main Results */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Viewer */}
            <GlassCard className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-ovacare-gray">
                    Original scan
                  </div>
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                    {preview && (
                      <img
                        src={preview}
                        alt="Uploaded ultrasound scan"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                </div>

                <div>
                  <div className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-ovacare-gray">
                    Grad-CAM overlay
                  </div>
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                    {results.visualization?.overlayImageDataUrl ? (
                      <img
                        src={results.visualization.overlayImageDataUrl}
                        alt="Grad-CAM heatmap overlay highlighting regions of interest"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 text-center p-4">
                        <span className="text-3xl">🔬</span>
                        <p className="text-xs text-ovacare-gray">
                          Grad-CAM loading…
                        </p>
                        <p className="text-xs text-gray-400">
                          The heatmap will appear after the model processes your image.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {results.visualization?.overlayImageDataUrl && (
                <div className="mb-3 text-xs text-ovacare-gray">
                  Heatmap generated with Grad-CAM on {results.visualization.layerName || 'the final convolutional layer'}.
                </div>
              )}
              {!results.visualization?.overlayImageDataUrl && (
                <div className="mb-3 text-xs text-ovacare-gray">
                  Grad-CAM visualization is unavailable for this analysis.
                </div>
              )}
              {results.visualization?.layerName && (
                <div className="mb-3 text-xs text-ovacare-gray">
                  Grad-CAM layer: {results.visualization.layerName}
                </div>
              )}

            </GlassCard>

            {/* Main Results */}
            <div className="space-y-6">
              <GlassCard className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  {results.diagnosis === 'PCOS Detected' ? (
                    <AlertCircle className="w-6 h-6 text-amber-500" />
                  ) : (
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  )}
                  <h3 className="text-xl font-bold text-ovacare-navy">
                    {results.diagnosis}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-white/50 rounded-lg">
                    <div className="text-2xl font-bold text-ovacare-purple">
                      {results.confidence}%
                    </div>
                    <div className="text-sm text-ovacare-gray">{t('scan.resultsSection.confidenceLabel')}</div>
                  </div>
                  <div className="text-center p-3 bg-white/50 rounded-lg">
                    <div className="text-2xl font-bold text-amber-600">
                      {results.severity}
                    </div>
                    <div className="text-sm text-ovacare-gray">{t('scan.resultsSection.severityLabel')}</div>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-ovacare-purple/10 rounded-lg">
                  <span className="font-medium text-ovacare-navy">
                    {t('scan.resultsSection.follicleCountLabel')}:
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-ovacare-purple">
                      {results.follicleCount}
                    </span>
                    {results.follicleCountReliable === false && (
                      <span
                        title="This count is an AI-based estimate. Automated counting was not reliable for this image due to speckle noise. A radiologist should confirm."
                        className="cursor-help rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700 border border-amber-200"
                      >
                        ~estimated
                      </span>
                    )}
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Detailed Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="w-6 h-6 text-ovacare-purple" />
                <h4 className="font-bold text-ovacare-navy">{t('scan.technicalDetails.title')}</h4>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>{t('scan.technicalDetails.follicleSize')}</span>
                  <span className="font-medium">
                    {results.technicalDetails.follicleSize}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t('scan.technicalDetails.ovarianVolume')}</span>
                  <span className="font-medium">
                    {results.technicalDetails.ovarianVolume}
                  </span>
                </div>
                <div className="pt-2 text-xs text-ovacare-gray">
                  {results.technicalDetails.morphology}
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="w-6 h-6 text-ovacare-pink" />
                <h4 className="font-bold text-ovacare-navy">{t('scan.nextSteps.title')}</h4>
              </div>
              <ul className="space-y-2 text-sm">
                {results.recommendations.slice(0, 3).map((rec: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-ovacare-pink mt-2 flex-shrink-0" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="w-6 h-6 text-ovacare-deep" />
                <h4 className="font-bold text-ovacare-navy">{t('scan.reportActions.title')}</h4>
              </div>
              <div className="space-y-3">
                <button
                  onClick={handleDownloadPdf}
                  disabled={downloadingPdf}
                  className="w-full p-2 text-left text-sm bg-white/50 hover:bg-white/70 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-60"
                >
                  {downloadingPdf ? (
                    <Loader2 className="w-4 h-4 animate-spin text-ovacare-purple" />
                  ) : (
                    <Download className="w-4 h-4 text-ovacare-purple" />
                  )}
                  {t('scan.reportActions.downloadPdf')}
                </button>
              </div>
            </GlassCard>
          </div>

          {(actionMessage || actionError) && (
            <div
              className={`rounded-lg px-4 py-3 text-sm ${
                actionError
                  ? 'bg-red-50 text-red-700 border border-red-200'
                  : 'bg-green-50 text-green-700 border border-green-200'
              }`}
            >
              {actionError || actionMessage}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <GradientButton size="lg" onClick={() => setActivePage('doctors')}>
              {t('scan.resultsSection.findSpecialist')}
            </GradientButton>
            <GradientButton
              variant="outline"
              size="lg"
              onClick={() => setActivePage('education')}
            >
              {t('scan.resultsSection.learnAboutPcos')}
            </GradientButton>
            <GradientButton variant="outline" size="lg" onClick={reset}>
              {t('scan.resultsSection.uploadNewScan')}
            </GradientButton>
          </div>
        </motion.div>
      </div>
    )
  }

  if (analyzing) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
        >
          <GlassCard className="p-12">
            <div className="relative mb-8">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-ovacare-purple to-ovacare-pink flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-white animate-spin" />
              </div>
              <div className="absolute inset-0 w-20 h-20 mx-auto rounded-full border-4 border-ovacare-purple/20 animate-ping" />
            </div>
            
            <h2 className="text-2xl font-bold text-ovacare-navy mb-4 flex items-center justify-center gap-2">
              {t('scan.analyzeButton')} <Search className="w-6 h-6 text-ovacare-purple" />
            </h2>
            <p className="text-ovacare-gray mb-8">
              {t('scan.analyzingSubtitle')}
            </p>

            <div className="space-y-4 text-left max-w-md mx-auto">
              {(t('scan.analyzingSteps', { returnObjects: true }) as string[]).map((step, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 p-3 bg-white/30 rounded-lg"
                  initial={{
                    opacity: 0.3,
                  }}
                  animate={{
                    opacity: i < 3 ? 1 : 0.3,
                  }}
                  transition={{
                    delay: i * 0.5,
                    duration: 0.5,
                  }}
                >
                  {i < 3 ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <Clock className="w-5 h-5 text-ovacare-gray" />
                  )}
                  <span className="text-sm">{step}</span>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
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
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-ovacare-navy mb-4">
            {t('scan.pageTitle')}
          </h1>
          <p className="text-lg text-ovacare-gray max-w-2xl mx-auto">
            {t('scan.pageSubtitle')}
          </p>
        </div>

        {(actionMessage || actionError) && (
          <div
            className={`mb-8 rounded-lg px-4 py-3 text-sm flex items-center gap-2 ${
              actionError
                ? 'bg-red-50 text-red-700 border border-red-200'
                : 'bg-green-50 text-green-700 border border-green-200'
            }`}
          >
            {actionError && <AlertCircle className="w-5 h-5 flex-shrink-0" />}
            {!actionError && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
            <span>{actionError || actionMessage}</span>
          </div>
        )}

        <div className="space-y-8">
          {/* Upload Area */}
          {!uploadedFile ? (
            <GlassCard className="p-8">
              <div
                className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 ${
                  dragActive
                    ? 'border-ovacare-purple bg-ovacare-purple/5 scale-105'
                    : 'border-gray-300 hover:border-ovacare-purple hover:bg-gray-50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    e.target.files?.[0] && handleFileSelect(e.target.files[0])
                  }
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                <div className="space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-ovacare-purple to-ovacare-pink flex items-center justify-center">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-ovacare-navy mb-2">
                      {t('scan.uploadSection.uploadTitle')}
                    </h3>
                    <p className="text-ovacare-gray mb-4">
                      {t('scan.uploadSection.dragInstruction')}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center text-xs text-ovacare-gray">
                    {(t('scan.uploadSection.supportedFileTypes', { returnObjects: true }) as string[]).map((format) => (
                      <span key={format} className="px-2 py-1 bg-white/50 rounded">{format}</span>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Preview */}
              <GlassCard className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-ovacare-navy">{t('scan.uploadSection.previewLabel')}</h3>
                  <button
                    onClick={reset}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 mb-4">
                  {preview && (
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="text-sm text-ovacare-gray space-y-1">
                  <div className="flex items-center gap-2">
                    <FileImage className="w-4 h-4" />
                    {uploadedFile.name}
                  </div>
                  <div>Size: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</div>
                </div>
              </GlassCard>

              {/* Analysis Options */}
              <GlassCard className="p-6">
                <h3 className="font-bold text-ovacare-navy mb-6">
                  {t('scan.analysisOptions.title')}
                </h3>

                <div className="space-y-4 mb-8">
                  <div className="p-4 bg-white/50 rounded-lg border border-ovacare-purple/20">
                    <div className="flex items-center gap-3 mb-2">
                      <CheckCircle className="w-5 h-5 text-ovacare-purple" />
                      <span className="font-medium">{t('scan.analysisOptions.standard.name')}</span>
                    </div>
                    <p className="text-sm text-ovacare-gray pl-8">
                      {t('scan.analysisOptions.standard.description')}
                    </p>
                  </div>

                </div>

                <div className="space-y-3">
                  <GradientButton
                    size="lg"
                    className="w-full"
                    onClick={simulateAnalysis}
                  >
                    <Brain className="w-5 h-5 mr-2" />
                    {t('scan.analysisOptions.startAnalysis')}
                  </GradientButton>

                </div>
              </GlassCard>
            </div>
          )}

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(t('scan.infoCards', { returnObjects: true }) as Array<{
              icon: string
              title: string
              description: string
            }>).map((card, i) => (
              <GlassCard key={i} className="p-6 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                  {card.icon === 'checkCircle' && <CheckCircle className="w-6 h-6 text-green-600" />}
                  {card.icon === 'brain' && <Brain className="w-6 h-6 text-blue-600" />}
                  {card.icon === 'activity' && <Activity className="w-6 h-6 text-purple-600" />}
                </div>
                <h4 className="font-bold text-ovacare-navy mb-2">{card.title}</h4>
                <p className="text-sm text-ovacare-gray">
                  {card.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}