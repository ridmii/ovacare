/**
 * Complete English, Sinhala (සිංහල), and Tamil (தமிழ்) translation bundles
 * for all redesigned OvaCare pages, modals, and the OvaCare Assistant chatbot.
 */

export const redesignEn = {
  navbar: {
    myProfileDashboard: 'My Profile & Dashboard',
    signOut: 'Sign Out',
    login: 'Log in',
    signup: 'Sign up',
    servingSriLanka: 'Serving Sri Lankan Healthcare',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    userMenu: 'User menu',
  },
  footer: {
    clinicalDisclaimer:
      'OvaCare provides AI-assisted educational and decision-support insights only. It does not provide a medical diagnosis, replace a licensed clinician, or prescribe treatment. Always consult a qualified gynecologist or healthcare professional for clinical evaluation.',
    encryptedUploads: 'Encrypted Uploads',
    userControlledDeletion: 'User-Controlled Scan Deletion',
    decisionSupportOnly: 'Decision-Support Only',
  },
  homeRedesign: {
    heroBadge: 'AI-Assisted Reproductive Health Platform',
    heroTitleBefore: 'Understand your',
    heroTitleHighlight: 'reproductive health',
    heroTitleAfter: 'with confidence',
    heroSubtitle:
      'Upload an ultrasound, get a clear plain-language report, and find a specialist for the next step.',
    startFreeAnalysis: 'Start free analysis',
    learnAboutPcos: 'Learn about PCOS',
    trustEncrypted: 'Encrypted uploads',
    trustDelete: 'You can delete your scan',
    trustNotDiagnosis: 'Not a diagnosis',
    previewTitle: 'Illustrative Ultrasound Preview',
    sampleOnly: 'Sample Only',
    illustrativeMarkers: 'Illustrative follicle markers',
    sampleReportStatus: 'Sample Report Status',
    illustrativeSummaryReady: 'Illustrative Summary Ready',
    visualReview: 'Visual Review',
    heroDisclaimerLabel: 'Illustrative visual only:',
    heroDisclaimerText:
      'Shown for demonstration purposes. AI analysis supports clinician discussions and is not a medical diagnosis.',
    howItWorksEyebrow: 'Simple Process',
    howItWorksTitle: 'How OvaCare Works',
    howItWorksSubtitle:
      'From uploading an ultrasound image to preparing informed questions for your doctor.',
    steps: [
      {
        number: '01',
        title: 'Upload Scan',
        description:
          'Drag and drop your pelvic ultrasound image (JPG or PNG). Uploads are encrypted in transit and validated automatically.',
      },
      {
        number: '02',
        title: 'AI Analysis',
        description:
          'Our deep learning model examines ovarian morphology and generates a Grad-CAM attention overlay highlighting key regions.',
      },
      {
        number: '03',
        title: 'Get Results',
        description:
          'Review a clear, plain-language visual report with estimated follicle indicators, limitations, and downloadable PDF.',
      },
      {
        number: '04',
        title: 'Take Action',
        description:
          'Explore evidence-based PCOS guides and connect with gynecologists or endocrinologists for clinical confirmation.',
      },
    ],
    reportPreviewEyebrow: 'Illustrative Report Preview',
    reportPreviewTitle: 'Clear, Plain-Language Visual Reports',
    reportPreviewSubtitle:
      'See what an OvaCare analysis report includes before you upload. Every metric is explained in everyday language.',
    reportPreviewBanner: 'Illustrative Example — Not a Real Patient Report',
    reportPreviewCardTitle: 'Sample Ovarian Ultrasound Summary',
    tryWithYourScan: 'Try with your scan',
    originalScanSample: 'Original Scan (Sample)',
    gradCamAttention: 'Grad-CAM Attention',
    illustrativePatternLabel: 'Illustrative Pattern',
    illustrativePatternValue: 'Polycystic Features',
    follicleEstimateLabel: 'Follicle Estimate',
    follicleEstimateValue: '14 detected (sample)',
    morphologyNoteLabel: 'Morphology Note',
    morphologyNoteValue: 'Peripheral distribution',
    plainLanguageTitle: 'Plain-Language Explanation',
    plainLanguageBody:
      'The Grad-CAM attention overlay highlights regions of the scan where multiple small follicles were identified. Your downloadable PDF report summarizes these visual cues so you can share them during a clinical consultation.',
    limitationsTitle: 'Important Limitations',
    limitationsBody:
      'Ultrasound appearance alone cannot confirm PCOS. Image quality, angle, and speckle noise can affect automated counts.',
    nextStepsTitle: 'Recommended Next Steps',
    nextStepsBody:
      'Share your original scan and PDF summary with a licensed gynecologist to review blood tests and clinical history.',
    bentoEyebrow: 'Platform Capabilities',
    bentoTitle: 'Why Choose OvaCare',
    bentoSubtitle:
      'Everything you need to understand ultrasound findings, learn about PCOS, and find qualified care in one calm space.',
    bentoScanTitle: 'AI-Assisted Scan Analysis',
    bentoScanDesc:
      'Built on EfficientNetB4 convolutional networks paired with OpenCV follicle contour detection and Grad-CAM explainability, helping surface morphological patterns in seconds.',
    bentoReportsTitle: 'Visual, Shareable Reports',
    bentoReportsDesc:
      'Side-by-side original and attention overlays with structured technical details and one-click PDF export for your doctor visit.',
    bentoReportsCta: 'Open AI Scan Workspace',
    bentoEduTitle: 'PCOS Educational Library',
    bentoEduDesc:
      'Interactive 3D ovary comparison, nutrition guides tailored to Sri Lankan diets, exercise plans, and multilingual resources in English, Sinhala, and Tamil.',
    bentoEduCta: 'Browse Education Hub',
    bentoDoctorsTitle: 'Specialist Discovery & Care Navigation',
    bentoDoctorsDesc:
      'Search gynecologists, endocrinologists, and fertility specialists by city, specialty, and spoken language so your next step is effortless.',
    bentoDoctorsMeta: 'Filter by specialty, location & language',
    bentoDoctorsCta: 'Find a specialist',
    eduPreviewEyebrow: 'Knowledge Library',
    eduPreviewTitle: 'PCOS Education & Guides',
    exploreAllArticles: 'Explore all articles',
    readGuide: 'Read guide',
    eduArticles: [
      {
        category: 'Symptoms & Diagnosis',
        title: 'Understanding PCOS & Rotterdam Criteria',
        description:
          'Learn how clinicians evaluate hormonal markers, cycle patterns, and ultrasound morphology together.',
        readTime: '6 min read',
      },
      {
        category: 'Nutrition',
        title: 'Low-GI Sri Lankan Meals for Hormonal Balance',
        description:
          'Practical daily food swaps featuring red rice, legumes, and leafy greens to support insulin sensitivity.',
        readTime: '5 min read',
      },
      {
        category: 'Movement & Wellness',
        title: 'Strength & Low-Impact Exercise for PCOS',
        description:
          'A sustainable weekly movement framework designed to improve metabolic health without cortisol spikes.',
        readTime: '4 min read',
      },
    ],
    doctorPreviewEyebrow: 'Specialist Directory',
    doctorPreviewTitle: "Connect with Women's Health Specialists",
    doctorPreviewDesc:
      'AI analysis is only the first step. Explore our directory of gynecologists, endocrinologists, and fertility consultants to discuss your ultrasound and symptoms with a licensed clinician.',
    browseDirectory: 'Browse Specialist Directory',
    specialistHighlights: [
      {
        role: 'Obstetrics & Gynaecology (VOG)',
        focus: 'Ultrasound review, cycle regulation & comprehensive PCOS care',
        locations: 'Colombo, Kandy, Chilaw',
      },
      {
        role: 'Reproductive Endocrinology',
        focus: 'Insulin resistance, androgen levels & metabolic management',
        locations: 'Colombo & Telehealth',
      },
      {
        role: 'Fertility & IVF Specialists',
        focus: 'Ovulation support, family planning & reproductive guidance',
        locations: 'Colombo & Major Hospitals',
      },
    ],
    trustEyebrow: 'Privacy & Responsible AI',
    trustTitle: 'Built for Privacy, Clarity & Clinical Responsibility',
    trustSubtitle:
      'Your health images are personal. We design OvaCare around consent, transparency, and safe clinical boundaries.',
    trustCards: [
      {
        title: 'Encrypted Uploads & Consent',
        description:
          'Ultrasound files are transmitted over encrypted connections. In your profile settings, you explicitly control whether scan images are retained.',
      },
      {
        title: 'Transparent AI Explainability',
        description:
          'Rather than a black-box score, OvaCare pairs predictions with Grad-CAM visual attention overlays and flags when automated follicle counts may be uncertain.',
      },
      {
        title: 'Decision-Support, Not Diagnosis',
        description:
          'OvaCare never replaces a physician. Reports are designed to help you ask informed questions during an appointment with a qualified specialist.',
      },
    ],
    finalCtaTitle: 'Ready to understand your ultrasound with clarity?',
    finalCtaSubtitle:
      'Start a private AI-assisted scan analysis or explore our PCOS knowledge library today.',
    finalCtaSecondary: 'Find a specialist',
  },
  scanRedesign: {
    workspaceBadge: 'AI Ultrasound Workspace',
    steps: {
      upload: 'Upload',
      validate: 'Validate',
      analyze: 'Analyze',
      report: 'Report',
    },
    browseFiles: 'Browse Files',
    maxSizeBadge: 'Max 10 MB',
    privacyBar: 'Encrypted transfer · Delete anytime · Not a medical diagnosis',
    processedBy: 'Processed via OvaCare AI Engine',
    replace: 'Replace',
    removeScan: 'Remove scan',
    readyTitle: 'Ready for AI Analysis',
    readyDesc:
      'Your scan passed format and size validation. Start the analysis to generate a plain-language summary and Grad-CAM attention overlay.',
    clinicalNoteLabel: 'Clinical note:',
    clinicalNoteBody:
      "AI output is decision-support information only and does not replace a licensed clinician's diagnosis.",
    chooseDifferent: 'Choose a different image',
    analyzingTitle: 'Analyzing Ultrasound Image…',
    analyzingDesc:
      'Running EfficientNetB4 inference, contour estimation, and Grad-CAM attention mapping. This typically takes a few seconds.',
    analyzingSteps: [
      'Preprocessing and normalizing ultrasound resolution',
      'Running neural network feature extraction',
      'Generating Grad-CAM attention heatmap & summary',
    ],
    completeBadge: 'AI Analysis Complete',
    reportTitle: 'Your Ultrasound Decision-Support Report',
    reportSubtitle:
      'Review the visual attention map, morphological indicators, and recommended clinical next steps below.',
    disclaimerLabel: 'Decision-support only — not a medical diagnosis:',
    disclaimerBody:
      'These AI-generated findings are intended to support conversations with a qualified gynecologist or radiologist. Clinical PCOS diagnosis requires reviewing symptoms, hormone labs, and physician-verified imaging.',
    visualCardTitle: 'Scan & Attention Visualization',
    layerLabel: 'Layer',
    originalScan: 'Original Scan',
    gradCamOverlay: 'Grad-CAM Overlay',
    gradCamUnavailable: 'Grad-CAM overlay is unavailable for this image.',
    patternAssessment: 'AI Pattern Assessment',
    estimatedBadge: '~est.',
    estimatedTooltip:
      'Automated counting had lower reliability due to ultrasound speckle noise. Confirm with a radiologist.',
    nextActions: 'Next Actions',
    retry: 'Retry',
    errUnsupportedType:
      'Unsupported file type. Please upload a JPG, PNG, or WebP ultrasound image.',
    errFileTooLarge: 'File is too large ({{size}} MB). Maximum supported size is {{max}} MB.',
    errAnalysisFailed:
      'Analysis could not be completed ({{error}}). Please verify the backend service is reachable or try again with a clear ultrasound image.',
    pdfSuccess: 'PDF report downloaded successfully.',
    pdfFailed: 'Failed to generate PDF report. Please try again.',
    infoCards: [
      {
        title: 'Private by Design',
        desc: 'Uploads are encrypted in transit and you control scan storage preferences in your profile.',
      },
      {
        title: 'Explainable AI',
        desc: 'Grad-CAM heatmaps show which regions of your ultrasound influenced the model output.',
      },
      {
        title: 'Doctor-Ready PDF',
        desc: 'Download a clean summary to bring to your gynecologist or endocrinologist appointment.',
      },
    ],
  },
  educationRedesign: {
    libraryBadge: 'Medical Knowledge Library',
    featuredBadge: 'Featured Guide',
    readTimeSixMin: '6 min read',
    readOverview: 'Read Overview',
    browseResearch: 'Browse Research & Articles',
    ovary3dTitle: 'Healthy Ovary vs PCOS Ovary',
    ovary3dSubtitle:
      'An interactive 3D illustration showing how a healthy ovary and a PCOS ovary differ.',
    loading3d: 'Loading 3D model…',
    educationalVideos: 'Educational Videos',
  },
  doctorsRedesign: {
    directoryBadge: 'Specialist Directory',
    demoNoticeLabel: 'Demonstration Notice:',
    demoNoticeBody:
      'Appointment slots and availability shown here are simulated for research and demonstration purposes and do not represent live hospital bookings. Specialist details can be verified directly via Doc990 or hospital clinics.',
    demoProfile: 'Demo Profile',
    demoSchedulingTitle: 'Demo Scheduling Notice',
    demoSchedulingNote:
      'Availability and appointment slots shown are simulated for demonstration. Verify live clinic schedules directly with the specialist or Doc990.',
    viewDoctorDetails: 'View doctor details',
  },
  authRedesign: {
    loginHeroSubtitle:
      'Manage your appointments, privacy preferences, and ultrasound analysis workflow in one secure place.',
    forgotCheckInbox: 'Check your inbox',
    forgotSentNote:
      "If {{email}} is registered, we've sent a reset link. Check your email and follow the instructions.",
    forgotSpamNote: "Didn't receive it? Check your spam folder or try again in a few minutes.",
    backToSignIn: 'Back to Sign In',
    forgotTitle: 'Forgot your password?',
    forgotSubtitle: "Enter your account email and we'll send you a reset link.",
    forgotEmailLabel: 'Email address',
    sendResetLink: 'Send Reset Link',
    resetTitle: 'Reset your password',
    resetSubtitle: 'Enter a new password for {{email}}.',
    resetUpdatedTitle: 'Password updated!',
    resetUpdatedDesc:
      'Your password has been changed successfully. You can now log in with your new password.',
    goToSignIn: 'Go to Sign In',
    newPasswordLabel: 'New password',
    newPasswordPlaceholder: 'At least 6 characters',
    confirmPasswordLabel: 'Confirm password',
    confirmPasswordPlaceholder: 'Repeat new password',
    updatePassword: 'Update Password',
    errEnterEmail: 'Please enter your email address.',
    errPasswordLength: 'Password must be at least 6 characters.',
    errPasswordMismatch: 'Passwords do not match.',
    errInvalidResetLink: 'Invalid or missing reset link. Please request a new one.',
  },
  profileRedesign: {
    editBtn: 'Edit',
    cancelBtn: 'Cancel',
    cancelModalTitle: 'Cancel Appointment',
    cancelModalDesc:
      'Are you sure you want to cancel this appointment with {{doctor}}? This action cannot be undone.',
    cancelReasonLabel: 'Reason for cancellation (optional)',
    cancelReasonPlaceholder: 'Tell us why you are cancelling...',
    keepAppointment: 'Keep Appointment',
    confirmCancellation: 'Confirm Cancellation',
    editModalTitle: 'Edit Appointment',
    selectNewDate: 'Select New Date',
    selectNewTime: 'Select New Time',
    discardChanges: 'Discard Changes',
    saveChanges: 'Save Changes',
  },
  chatbot: {
    title: 'Ovi',
    statusOnline: 'Online · OvaCare Guide',
    tooltip: 'Hi, I’m Ovi! Need help with PCOS?',
    clearChat: 'Clear conversation',
    minimize: 'Minimize chat',
    close: 'Close chat',
    openAssistant: 'Open Ovi, your OvaCare assistant',
    dismissPrompt: 'Dismiss chat prompt',
    disclaimer: 'Educational support only — not medical advice or diagnosis.',
    welcome:
      "Hi there! 🌸 I'm Ovi, your OvaCare assistant. I'm here to help you understand PCOS, explore our platform, and answer your questions.",
    suggestedLabel: 'Suggested questions',
    suggestedQuestions: [
      'What is PCOS?',
      'Understand my symptoms',
      'How does AI scanning work?',
      'Find a specialist',
    ],
    placeholder: 'Ask Ovi about PCOS, scans, or specialists...',
    send: 'Send message',
    urgentHeader: 'Urgent Support Information',
    justNow: 'Just now',
    replies: {
      urgent:
        'It sounds like you may be experiencing an urgent medical or emotional situation. Please seek immediate professional care:\n\n• Medical emergency (Sri Lanka): Call 1990 (Suwa Seriya Ambulance) or go to the nearest emergency unit.\n• Emotional support (Sri Lanka): Call 1926 (National Mental Health Helpline) or Sumithrayo at +94 11 269 2909.\n\nOvi cannot provide emergency care or medical diagnosis.',
      systemRestricted:
        "I'm sorry, I'm restricted from running ML workflows, executing code or system commands, modifying models, or accessing backend and system operations.\n\nAs Ovi, I can only help with PCOS education, explaining OvaCare features, and guiding you to the AI Scan page or Specialist Directory.",
      whoBuiltYou:
        'I was built by a woman, for other women 💜 — created with care to empower women with clearer, more accessible reproductive health guidance and PCOS support.',
      greeting:
        "Hey there! 🌸 I'm doing great, thank you for asking! How are you feeling today? Whether you just want to chat or have a question about PCOS or OvaCare, I'm here for you.",
      thanks:
        "You're so welcome! 💜 Anytime you need a hand or just want to talk something through, I'm right here.",
      goodbye: 'Take good care of yourself! 🌸 Come back and chat anytime you need me.',
      diagnosisBoundary:
        'I cannot diagnose PCOS or recommend/prescribe medications or dosages. A formal PCOS diagnosis requires a licensed clinician reviewing your medical history, hormone blood tests, and ultrasound imaging (commonly using the Rotterdam criteria).\n\nYou can use OvaCare to review educational guides, prepare an AI-assisted ultrasound summary, and connect with a gynecologist or endocrinologist.',
      whatIsPcos:
        'Polycystic Ovary Syndrome (PCOS) is a common hormonal condition affecting women of reproductive age. Clinicians typically evaluate three areas (the Rotterdam criteria):\n\n1. Irregular or infrequent ovulation/periods\n2. Signs of higher androgen levels (such as acne, excess facial/body hair, or lab findings)\n3. Polycystic ovarian morphology seen on ultrasound\n\nPCOS is manageable with medical guidance, nutrition, and lifestyle support. Only a qualified doctor can confirm a diagnosis.',
      symptoms:
        'Common PCOS-associated symptoms include irregular or missed periods, persistent acne, excess hair growth (hirsutism), scalp hair thinning, weight fluctuations, fatigue, and mood changes.\n\nBecause other conditions (like thyroid or prolactin disorders) can cause similar signs, tracking your cycle and discussing these symptoms with a gynecologist or endocrinologist is the best next step.',
      aiScan:
        'OvaCare’s AI Scan workflow has four simple steps:\n\n1. Upload a pelvic ultrasound image (JPG, PNG, or WebP, up to 10 MB).\n2. Your file is validated and analyzed using our EfficientNetB4 model and follicle contour detector.\n3. We generate a visual Grad-CAM attention overlay showing which regions influenced the output.\n4. You receive a plain-language summary and a downloadable PDF to share with your doctor.\n\nAll AI outputs are decision-support only—not a confirmed diagnosis.',
      doctors:
        'You can browse our Specialist Directory to filter gynecologists (VOG), endocrinologists, and fertility specialists by specialty, city, and spoken language (English, Sinhala, Tamil).\n\nNote that appointment slots shown in OvaCare are currently for demonstration; specialist profiles can also be verified directly via Doc990 or hospital clinics.',
      lifestyle:
        'Evidence-based lifestyle habits can meaningfully support insulin sensitivity and hormone balance in PCOS—such as low-glycemic whole foods (e.g., red rice, legumes, leafy greens), regular strength training, low-impact cardio, and restorative sleep.\n\nOur Education Hub includes a downloadable 7-day Sri Lankan PCOS-friendly meal plan and a 4-week beginner exercise program.',
      privacy:
        'Your privacy comes first at OvaCare. Uploads are encrypted in transit, and in your Profile Privacy Settings you control whether ultrasound scan images are saved or not. You can update your consent or delete your data at any time.',
      fallback:
        'I can help you understand PCOS, explain how OvaCare’s AI ultrasound analysis and Grad-CAM reports work, point you to nutrition & exercise guides, or help you find a women’s health specialist.\n\nWhat would you like to explore? (Note: I provide educational guidance only and cannot give a medical diagnosis.)',
    },
    actions: {
      crisisResources: 'View Crisis Resources',
      findSpecialist: 'Find a Specialist',
      readDiagnosisGuide: 'Read Diagnosis Guide',
      exploreEducation: 'Explore Education Hub',
      startAiScan: 'Start AI Scan',
      symptomsAnd3d: 'PCOS Symptoms & 3D Model',
      openScanWorkspace: 'Open AI Scan Workspace',
      browseDirectory: 'Browse Specialist Directory',
      nutritionAndExercise: 'Open Nutrition & Exercise Guides',
      goToScan: 'Go to AI Scan',
    },
  },
};

export const redesignSi = {
  navbar: {
    myProfileDashboard: 'මගේ පැතිකඩ සහ උපකරණ පුවරුව',
    signOut: 'ඉවත් වන්න',
    login: 'පිවිසෙන්න',
    signup: 'ලියාපදිංචි වන්න',
    servingSriLanka: 'ශ්‍රී ලාංකීය සෞඛ්‍ය සේවාව වෙනුවෙන්',
    openMenu: 'සංචලන මෙනුව විවෘත කරන්න',
    closeMenu: 'සංචලන මෙනුව වසන්න',
    userMenu: 'පරිශීලක මෙනුව',
  },
  footer: {
    clinicalDisclaimer:
      'OvaCare සපයන්නේ AI සහාය ලත් අධ්‍යාපනික සහ තීරණ-සහාය තොරතුරු පමණි. එය වෛද්‍ය රෝග විනිශ්චයක් නොවන අතර සුදුසුකම් ලත් වෛද්‍යවරයෙකුගේ උපදෙස් හෝ ප්‍රතිකාර වෙනුවට ආදේශකයක් නොවේ. සෑම විටම සුදුසුකම් ලත් ප්‍රසව හා නාරිවේද වෛද්‍යවරයෙකු හමුවන්න.',
    encryptedUploads: 'සංකේතාංකනය කළ උඩුගත කිරීම්',
    userControlledDeletion: 'ස්කෑන් මකා දැමීමේ පාලනය ඔබ සතුයි',
    decisionSupportOnly: 'තීරණ-සහාය සඳහා පමණි',
  },
  homeRedesign: {
    heroBadge: 'AI සහාය ලත් ප්‍රජනන සෞඛ්‍ය වේදිකාව',
    heroTitleBefore: 'ඔබේ',
    heroTitleHighlight: 'ප්‍රජනන සෞඛ්‍යය',
    heroTitleAfter: 'විශ්වාසයෙන් අවබෝධ කර ගන්න',
    heroSubtitle:
      'අල්ට්‍රාසවුන්ඩ් ස්කෑන් පිටපතක් උඩුගත කර පැහැදිලි සරල වාර්තාවක් ලබාගෙන, ඊළඟ පියවර සඳහා විශේෂඥ වෛද්‍යවරයෙකු සොයාගන්න.',
    startFreeAnalysis: 'නොමිලේ විශ්ලේෂණය අරඹන්න',
    learnAboutPcos: 'PCOS ගැන ඉගෙන ගන්න',
    trustEncrypted: 'සංකේතාංකනය කළ උඩුගත කිරීම්',
    trustDelete: 'ඔබට ස්කෑන් මකා දැමිය හැකිය',
    trustNotDiagnosis: 'වෛද්‍ය රෝග විනිශ්චයක් නොවේ',
    previewTitle: 'නිදර්ශන අල්ට්‍රාසවුන්ඩ් පෙරදසුන',
    sampleOnly: 'නිදර්ශනයක් පමණි',
    illustrativeMarkers: 'නිදර්ශන කෝෂිකා සලකුණු',
    sampleReportStatus: 'නිදර්ශන වාර්තා තත්ත්වය',
    illustrativeSummaryReady: 'නිදර්ශන සාරාංශය සූදානම්',
    visualReview: 'දෘශ්‍ය සමාලෝචනය',
    heroDisclaimerLabel: 'නිදර්ශන රූපයක් පමණි:',
    heroDisclaimerText:
      'ප්‍රදර්ශනය සඳහා පමණක් දක්වා ඇත. AI විශ්ලේෂණය වෛද්‍ය සාකච්ඡා සඳහා සහායක් වන අතර වෛද්‍ය රෝග විනිශ්චයක් නොවේ.',
    howItWorksEyebrow: 'සරල ක්‍රියාවලිය',
    howItWorksTitle: 'OvaCare ක්‍රියා කරන ආකාරය',
    howItWorksSubtitle:
      'අල්ට්‍රාසවුන්ඩ් රූපයක් උඩුගත කිරීමේ සිට ඔබේ වෛද්‍යවරයා සඳහා පැහැදිලි ප්‍රශ්න සූදානම් කිරීම දක්වා.',
    steps: [
      {
        number: '01',
        title: 'ස්කෑන් උඩුගත කරන්න',
        description:
          'ඔබේ ශ්‍රෝණි අල්ට්‍රාසවුන්ඩ් රූපය (JPG හෝ PNG) ඇද දමන්න. උඩුගත කිරීම් සංකේතාංකනය කර ස්වයංක්‍රීයව පරීක්ෂා කෙරේ.',
      },
      {
        number: '02',
        title: 'AI විශ්ලේෂණය',
        description:
          'අපගේ ගැඹුරු ඉගෙනුම් ආකෘතිය ඩිම්බකෝෂ ව්‍යුහය පරීක්ෂා කර ප්‍රධාන කලාප පෙන්වන Grad-CAM අවධාන සිතියමක් සාදයි.',
      },
      {
        number: '03',
        title: 'ප්‍රතිඵල ලබාගන්න',
        description:
          'ඇස්තමේන්තුගත කෝෂිකා දර්ශක, සීමාවන් සහ බාගත කළ හැකි PDF වාර්තාවක් සමඟ සරල දෘශ්‍ය වාර්තාවක් බලන්න.',
      },
      {
        number: '04',
        title: 'පියවර ගන්න',
        description:
          'සාක්ෂි මත පදනම් වූ PCOS මාර්ගෝපදේශ කියවා සායනික තහවුරු කිරීම සඳහා විශේෂඥ වෛද්‍යවරයෙකු සම්බන්ධ කරගන්න.',
      },
    ],
    reportPreviewEyebrow: 'නිදර්ශන වාර්තා පෙරදසුන',
    reportPreviewTitle: 'පැහැදිලි, සරල භාෂාවෙන් දෘශ්‍ය වාර්තා',
    reportPreviewSubtitle:
      'උඩුගත කිරීමට පෙර OvaCare විශ්ලේෂණ වාර්තාවක අඩංගු දේ බලන්න. සෑම දත්තයක්ම සරලව පැහැදිලි කර ඇත.',
    reportPreviewBanner: 'නිදර්ශන උදාහරණය — සැබෑ රෝගී වාර්තාවක් නොවේ',
    reportPreviewCardTitle: 'නිදර්ශන ඩිම්බකෝෂ අල්ට්‍රාසවුන්ඩ් සාරාංශය',
    tryWithYourScan: 'ඔබේ ස්කෑන් පරීක්ෂා කරන්න',
    originalScanSample: 'මුල් ස්කෑන් රූපය (නිදර්ශන)',
    gradCamAttention: 'Grad-CAM අවධාන සිතියම',
    illustrativePatternLabel: 'නිදර්ශන රටාව',
    illustrativePatternValue: 'බහුකෝෂික ලක්ෂණ',
    follicleEstimateLabel: 'කෝෂිකා ඇස්තමේන්තුව',
    follicleEstimateValue: '14ක් හඳුනාගත් (නිදර්ශන)',
    morphologyNoteLabel: 'ව්‍යුහ සටහන',
    morphologyNoteValue: 'පරිධියේ විහිදුණු රටාව',
    plainLanguageTitle: 'සරල භාෂා පැහැදිලි කිරීම',
    plainLanguageBody:
      'Grad-CAM අවධාන සිතියම මඟින් කුඩා කෝෂිකා කිහිපයක් හඳුනාගත් ප්‍රදේශ පෙන්වයි. බාගත කළ හැකි PDF වාර්තාව මඟින් වෛද්‍ය හමුවේදී මෙම දෘශ්‍ය තොරතුරු බෙදාගැනීමට පහසු වේ.',
    limitationsTitle: 'වැදගත් සීමාවන්',
    limitationsBody:
      'අල්ට්‍රාසවුන්ඩ් පෙනුමෙන් පමණක් PCOS තහවුරු කළ නොහැක. රූපයේ පැහැදිලිතාව සහ කෝණය ස්වයංක්‍රීය ගණනයට බලපෑ හැකිය.',
    nextStepsTitle: 'නිර්දේශිත ඊළඟ පියවර',
    nextStepsBody:
      'රුධිර පරීක්ෂණ සහ සායනික ඉතිහාසය සමාලෝචනය කිරීමට ඔබේ මුල් ස්කෑන් සහ PDF වාර්තාව නාරිවේද වෛද්‍යවරයෙකු වෙත ඉදිරිපත් කරන්න.',
    bentoEyebrow: 'වේදිකාවේ හැකියාවන්',
    bentoTitle: 'OvaCare තෝරාගත යුත්තේ ඇයි?',
    bentoSubtitle:
      'අල්ට්‍රාසවුන්ඩ් ප්‍රතිඵල තේරුම් ගැනීමට, PCOS ගැන ඉගෙන ගැනීමට සහ සුදුසුකම් ලත් වෛද්‍ය සේවා සොයාගැනීමට අවශ්‍ය සියල්ල එකම තැනකින්.',
    bentoScanTitle: 'AI සහාය ලත් ස්කෑන් විශ්ලේෂණය',
    bentoScanDesc:
      'EfficientNetB4 ස්නායු ජාල, OpenCV කෝෂිකා හඳුනාගැනීම සහ Grad-CAM දෘශ්‍ය පැහැදිලි කිරීම සමඟ තත්පර කිහිපයකින් රටා හඳුනාගැනීමට සහාය වේ.',
    bentoReportsTitle: 'දෘශ්‍ය, බෙදාගත හැකි වාර්තා',
    bentoReportsDesc:
      'මුල් රූපය සහ අවධාන සිතියම එකපෙළට දැක්වෙන අතර වෛද්‍ය හමුව සඳහා එක් ක්ලික් එකකින් PDF බාගත කළ හැකිය.',
    bentoReportsCta: 'AI ස්කෑන් වැඩබිම විවෘත කරන්න',
    bentoEduTitle: 'PCOS අධ්‍යාපන පුස්තකාලය',
    bentoEduDesc:
      'අන්තර්ක්‍රියාකාරී 3D ඩිම්බකෝෂ සංසන්දනය, ශ්‍රී ලාංකීය ආහාර සැලසුම්, ව්‍යායාම මාර්ගෝපදේශ සහ ඉංග්‍රීසි, සිංහල, දෙමළ භාෂාවලින් තොරතුරු.',
    bentoEduCta: 'අධ්‍යාපන මධ්‍යස්ථානය බලන්න',
    bentoDoctorsTitle: 'විශේෂඥ වෛද්‍ය නාමාවලිය',
    bentoDoctorsDesc:
      'නගරය, විශේෂඥතාව සහ කතා කරන භාෂාව අනුව ප්‍රසව හා නාරිවේද, අන්තරාසර්ග සහ සශ්‍රීකත්ව වෛද්‍යවරුන් පහසුවෙන් සොයාගන්න.',
    bentoDoctorsMeta: 'විශේෂඥතාව, ස්ථානය සහ භාෂාව අනුව පෙරන්න',
    bentoDoctorsCta: 'විශේෂඥයෙකු සොයන්න',
    eduPreviewEyebrow: 'දැනුම පුස්තකාලය',
    eduPreviewTitle: 'PCOS අධ්‍යාපනය සහ මාර්ගෝපදේශ',
    exploreAllArticles: 'සියලුම ලිපි බලන්න',
    readGuide: 'මාර්ගෝපදේශය කියවන්න',
    eduArticles: [
      {
        category: 'රෝග ලක්ෂණ සහ විනිශ්චය',
        title: 'PCOS සහ Rotterdam නිර්ණායක අවබෝධ කරගැනීම',
        description:
          'වෛද්‍යවරුන් හෝමෝන මට්ටම්, ඔසප් චක්‍ර රටා සහ අල්ට්‍රාසවුන්ඩ් ලක්ෂණ එක්ව ඇගයීම සිදු කරන ආකාරය ඉගෙන ගන්න.',
        readTime: 'මිනිත්තු 6 කියවීම',
      },
      {
        category: 'පෝෂණය',
        title: 'හෝමෝන සමතුලිතතාව සඳහා අඩු-GI ශ්‍රී ලාංකීය ආහාර',
        description:
          'ඉන්සියුලින් සංවේදීතාව වැඩි දියුණු කිරීමට රතු බත්, රනිල කුලයේ ආහාර සහ පලා වර්ග ඇතුළත් ප්‍රායෝගික ආහාර වෙනස්කම්.',
        readTime: 'මිනිත්තු 5 කියවීම',
      },
      {
        category: 'ව්‍යායාම සහ සුවතාව',
        title: 'PCOS සඳහා ශක්ති වර්ධන සහ මෘදු ව්‍යායාම',
        description:
          'ආතති හෝමෝන වැඩි නොවී පරිවෘත්තීය සෞඛ්‍යය දියුණු කිරීමට සැලසුම් කළ සතිපතා ව්‍යායාම රාමුව.',
        readTime: 'මිනිත්තු 4 කියවීම',
      },
    ],
    doctorPreviewEyebrow: 'විශේෂඥ නාමාවලිය',
    doctorPreviewTitle: 'කාන්තා සෞඛ්‍ය විශේෂඥයින් සමඟ සම්බන්ධ වන්න',
    doctorPreviewDesc:
      'AI විශ්ලේෂණය පළමු පියවර පමණි. ඔබේ අල්ට්‍රාසවුන්ඩ් සහ රෝග ලක්ෂණ සුදුසුකම් ලත් වෛද්‍යවරයෙකු සමඟ සාකච්ඡා කිරීමට අපගේ නාමාවලිය බලන්න.',
    browseDirectory: 'විශේෂඥ නාමාවලිය බලන්න',
    specialistHighlights: [
      {
        role: 'ප්‍රසව හා නාරිවේද (VOG)',
        focus: 'අල්ට්‍රාසවුන්ඩ් සමාලෝචනය, ඔසප් චක්‍ර නියාමනය සහ PCOS සත්කාර',
        locations: 'කොළඹ, මහනුවර, හලාවත',
      },
      {
        role: 'ප්‍රජනන අන්තරාසර්ග විද්‍යාව',
        focus: 'ඉන්සියුලින් ප්‍රතිරෝධය, ඇන්ඩ්‍රොජන් මට්ටම් සහ පරිවෘත්තීය කළමනාකරණය',
        locations: 'කොළඹ සහ මාර්ගගත සේවා',
      },
      {
        role: 'සශ්‍රීකත්ව සහ IVF විශේෂඥයින්',
        focus: 'ඩිම්බ මෝචන සහාය, පවුල් සැලසුම් සහ ප්‍රජනන මාර්ගෝපදේශනය',
        locations: 'කොළඹ සහ ප්‍රධාන රෝහල්',
      },
    ],
    trustEyebrow: 'පෞද්ගලිකත්වය සහ වගකිවයුතු AI',
    trustTitle: 'පෞද්ගලිකත්වය, පැහැදිලිභාවය සහ සායනික වගකීම මත ගොඩනැගී ඇත',
    trustSubtitle:
      'ඔබේ සෞඛ්‍ය රූප පුද්ගලිකයි. කැමැත්ත, විනිවිදභාවය සහ ආරක්ෂිත සායනික සීමාවන් මත OvaCare නිර්මාණය කර ඇත.',
    trustCards: [
      {
        title: 'සංකේතාංකනය සහ කැමැත්ත',
        description:
          'අල්ට්‍රාසවුන්ඩ් ගොනු සංකේතාංකනය කළ සම්බන්ධතා හරහා යවනු ලැබේ. ස්කෑන් රූප ගබඩා කරන්නේද යන්න ඔබේ පැතිකඩ සැකසුම්වලින් පාලනය කළ හැකිය.',
      },
      {
        title: 'විනිවිද පෙනෙන AI පැහැදිලි කිරීම',
        description:
          'OvaCare ප්‍රතිඵල සමඟ Grad-CAM දෘශ්‍ය අවධාන සිතියම් සපයන අතර ස්වයංක්‍රීය ගණනය අවිනිශ්චිත වූ විට ඒ බව පැහැදිලිව දන්වයි.',
      },
      {
        title: 'තීරණ-සහාය පමණි — විනිශ්චයක් නොවේ',
        description:
          'OvaCare කිසි විටෙක වෛද්‍යවරයෙකු වෙනුවට ආදේශ නොවේ. වෛද්‍ය හමුවේදී දැනුවත් ප්‍රශ්න ඇසීමට මෙම වාර්තා උපකාරී වේ.',
      },
    ],
    finalCtaTitle: 'ඔබේ අල්ට්‍රාසවුන්ඩ් පැහැදිලිව තේරුම් ගැනීමට සූදානම්ද?',
    finalCtaSubtitle:
      'අදම පෞද්ගලික AI සහාය ලත් ස්කෑන් විශ්ලේෂණයක් අරඹන්න හෝ අපගේ PCOS දැනුම පුස්තකාලය ගවේෂණය කරන්න.',
    finalCtaSecondary: 'විශේෂඥයෙකු සොයන්න',
  },
  scanRedesign: {
    workspaceBadge: 'AI අල්ට්‍රාසවුන්ඩ් වැඩබිම',
    steps: {
      upload: 'උඩුගත කරන්න',
      validate: 'තහවුරු කරන්න',
      analyze: 'විශ්ලේෂණය',
      report: 'වාර්තාව',
    },
    browseFiles: 'ගොනු තෝරන්න',
    maxSizeBadge: 'උපරිම 10 MB',
    privacyBar: 'සංකේතාංකනය කළ හුවමාරුව · ඕනෑම වේලාවක මකන්න · වෛද්‍ය රෝග විනිශ්චයක් නොවේ',
    processedBy: 'OvaCare AI එන්ජිම මඟින් සැකසේ',
    replace: 'වෙනස් කරන්න',
    removeScan: 'ස්කෑන් ඉවත් කරන්න',
    readyTitle: 'AI විශ්ලේෂණය සඳහා සූදානම්',
    readyDesc:
      'ඔබේ ස්කෑන් රූපය ආකෘති සහ ප්‍රමාණ පරීක්ෂාව සමත් විය. සරල සාරාංශය සහ Grad-CAM සිතියම ලබාගැනීමට විශ්ලේෂණය අරඹන්න.',
    clinicalNoteLabel: 'සායනික සටහන:',
    clinicalNoteBody:
      'AI ප්‍රතිඵල තීරණ-සහාය තොරතුරු පමණක් වන අතර සුදුසුකම් ලත් වෛද්‍යවරයෙකුගේ රෝග විනිශ්චයක් වෙනුවට ආදේශ නොවේ.',
    chooseDifferent: 'වෙනත් රූපයක් තෝරන්න',
    analyzingTitle: 'අල්ට්‍රාසවුන්ඩ් රූපය විශ්ලේෂණය කෙරේ…',
    analyzingDesc:
      'EfficientNetB4 ආකෘතිය, කෝෂිකා ඇස්තමේන්තුව සහ Grad-CAM අවධාන සිතියම්කරණය ක්‍රියාත්මක වෙමින් පවතී.',
    analyzingSteps: [
      'අල්ට්‍රාසවුන්ඩ් රූපය පූර්ව-සැකසුම් කිරීම',
      'ස්නායු ජාල ලක්ෂණ විශ්ලේෂණය ක්‍රියාත්මක කිරීම',
      'Grad-CAM අවධාන සිතියම සහ සාරාංශය සැකසීම',
    ],
    completeBadge: 'AI විශ්ලේෂණය සම්පූර්ණයි',
    reportTitle: 'ඔබේ අල්ට්‍රාසවුන්ඩ් තීරණ-සහාය වාර්තාව',
    reportSubtitle:
      'දෘශ්‍ය අවධාන සිතියම, ව්‍යුහාත්මක දර්ශක සහ නිර්දේශිත සායනික පියවර පහතින් බලන්න.',
    disclaimerLabel: 'තීරණ-සහාය පමණි — වෛද්‍ය රෝග විනිශ්චයක් නොවේ:',
    disclaimerBody:
      'මෙම AI ප්‍රතිඵල සුදුසුකම් ලත් නාරිවේද හෝ විකිරණවේද වෛද්‍යවරයෙකු සමඟ සාකච්ඡා කිරීමට සහාය වීම සඳහා පමණි. සායනික PCOS විනිශ්චය සඳහා රෝග ලක්ෂණ, හෝමෝන පරීක්ෂණ සහ වෛද්‍ය සමාලෝචනය අවශ්‍ය වේ.',
    visualCardTitle: 'ස්කෑන් සහ අවධාන දෘශ්‍යකරණය',
    layerLabel: 'ස්ථරය',
    originalScan: 'මුල් ස්කෑන් රූපය',
    gradCamOverlay: 'Grad-CAM සිතියම',
    gradCamUnavailable: 'මෙම රූපය සඳහා Grad-CAM දෘශ්‍යකරණය ලබාගත නොහැක.',
    patternAssessment: 'AI රටා තක්සේරුව',
    estimatedBadge: '~ඇස්ත.',
    estimatedTooltip:
      'අල්ට්‍රාසවුන්ඩ් ශබ්දය හේතුවෙන් ස්වයංක්‍රීය ගණනයේ විශ්වසනීයත්වය අඩු විය හැකිය. විකිරණවේදියෙකුගෙන් තහවුරු කරගන්න.',
    nextActions: 'ඊළඟ පියවර',
    retry: 'නැවත උත්සාහ කරන්න',
    errUnsupportedType: 'සහාය නොදක්වන ගොනු වර්ගයකි. කරුණාකර JPG, PNG, හෝ WebP රූපයක් උඩුගත කරන්න.',
    errFileTooLarge: 'ගොනුව විශාල වැඩියි ({{size}} MB). උපරිම සහාය දක්වන ප්‍රමාණය {{max}} MB වේ.',
    errAnalysisFailed:
      'විශ්ලේෂණය සම්පූර්ණ කළ නොහැකි විය ({{error}}). කරුණාකර පැහැදිලි අල්ට්‍රාසවුන්ඩ් රූපයක් සමඟ නැවත උත්සාහ කරන්න.',
    pdfSuccess: 'PDF වාර්තාව සාර්ථකව බාගත විය.',
    pdfFailed: 'PDF වාර්තාව සැකසීම අසාර්ථක විය. කරුණාකර නැවත උත්සාහ කරන්න.',
    infoCards: [
      {
        title: 'පෞද්ගලිකත්වය මුල් තැන',
        desc: 'උඩුගත කිරීම් සංකේතාංකනය වන අතර ගබඩා කැමැත්ත ඔබේ පැතිකඩෙන් පාලනය කළ හැකිය.',
      },
      {
        title: 'පැහැදිලි කළ හැකි AI',
        desc: 'Grad-CAM සිතියම් මඟින් ප්‍රතිඵලයට බලපෑ අල්ට්‍රාසවුන්ඩ් කලාප පෙන්වයි.',
      },
      {
        title: 'වෛද්‍ය හමුවට සූදානම් PDF',
        desc: 'ඔබේ නාරිවේද හෝ අන්තරාසර්ග වෛද්‍ය හමුවට රැගෙන යා හැකි පැහැදිලි සාරාංශයක් බාගත කරන්න.',
      },
    ],
  },
  educationRedesign: {
    libraryBadge: 'වෛද්‍ය දැනුම පුස්තකාලය',
    featuredBadge: 'විශේෂිත මාර්ගෝපදේශය',
    readTimeSixMin: 'මිනිත්තු 6 කියවීම',
    readOverview: 'සාරාංශය කියවන්න',
    browseResearch: 'පර්යේෂණ සහ ලිපි බලන්න',
    ovary3dTitle: 'නිරෝගී ඩිම්බකෝෂය සහ PCOS ඩිම්බකෝෂය',
    ovary3dSubtitle:
      'නිරෝගී ඩිම්බකෝෂයක් සහ PCOS ඩිම්බකෝෂයක් වෙනස් වන ආකාරය පෙන්වන අන්තර්ක්‍රියාකාරී 3D නිදර්ශනය.',
    loading3d: '3D ආකෘතිය පූරණය වේ…',
    educationalVideos: 'අධ්‍යාපනික වීඩියෝ',
  },
  doctorsRedesign: {
    directoryBadge: 'විශේෂඥ නාමාවලිය',
    demoNoticeLabel: 'ප්‍රදර්ශන දැන්වීම:',
    demoNoticeBody:
      'මෙහි දැක්වෙන හමුවීම් වේලාවන් පර්යේෂණ සහ ප්‍රදර්ශන අරමුණු සඳහා අනුකරණය කර ඇති අතර සජීවී රෝහල් වෙන්කිරීම් නොවේ. වෛද්‍ය තොරතුරු Doc990 හෝ රෝහල් සායන හරහා තහවුරු කළ හැකිය.',
    demoProfile: 'ප්‍රදර්ශන පැතිකඩ',
    demoSchedulingTitle: 'ප්‍රදර්ශන කාලසටහන් දැන්වීම',
    demoSchedulingNote:
      'මෙහි දැක්වෙන වේලාවන් ප්‍රදර්ශනය සඳහා පමණි. සජීවී සායන වේලාවන් වෛද්‍යවරයා හෝ Doc990 හරහා තහවුරු කරගන්න.',
    viewDoctorDetails: 'වෛද්‍ය විස්තර බලන්න',
  },
  authRedesign: {
    loginHeroSubtitle:
      'ඔබේ හමුවීම්, පෞද්ගලිකත්ව සැකසුම් සහ අල්ට්‍රාසවුන්ඩ් විශ්ලේෂණ කටයුතු එකම ආරක්ෂිත තැනකින් කළමනාකරණය කරන්න.',
    forgotCheckInbox: 'ඔබේ විද්‍යුත් තැපෑල පරීක්ෂා කරන්න',
    forgotSentNote:
      '{{email}} ලියාපදිංචි වී ඇත්නම්, මුරපදය යළි සැකසීමේ සබැඳියක් එවා ඇත. ඔබේ තැපෑල පරීක්ෂා කර උපදෙස් අනුගමනය කරන්න.',
    forgotSpamNote:
      'නොලැබුණේද? Spam ෆෝල්ඩරය පරීක්ෂා කරන්න හෝ මිනිත්තු කිහිපයකින් නැවත උත්සාහ කරන්න.',
    backToSignIn: 'පිවිසුමට ආපසු යන්න',
    forgotTitle: 'මුරපදය අමතක වුණාද?',
    forgotSubtitle:
      'ඔබේ ගිණුමේ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න, අපි යළි සැකසීමේ සබැඳියක් එවන්නෙමු.',
    forgotEmailLabel: 'විද්‍යුත් තැපැල් ලිපිනය',
    sendResetLink: 'යළි සැකසීමේ සබැඳිය යවන්න',
    resetTitle: 'ඔබේ මුරපදය යළි සකසන්න',
    resetSubtitle: '{{email}} සඳහා නව මුරපදයක් ඇතුළත් කරන්න.',
    resetUpdatedTitle: 'මුරපදය යාවත්කාලීන විය!',
    resetUpdatedDesc: 'ඔබේ මුරපදය සාර්ථකව වෙනස් කරන ලදී. දැන් නව මුරපදයෙන් පිවිසිය හැකිය.',
    goToSignIn: 'පිවිසුම් පිටුවට යන්න',
    newPasswordLabel: 'නව මුරපදය',
    newPasswordPlaceholder: 'අවම වශයෙන් අක්ෂර 6ක්',
    confirmPasswordLabel: 'මුරපදය තහවුරු කරන්න',
    confirmPasswordPlaceholder: 'නව මුරපදය නැවත ඇතුළත් කරන්න',
    updatePassword: 'මුරපදය යාවත්කාලීන කරන්න',
    errEnterEmail: 'කරුණාකර ඔබේ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න.',
    errPasswordLength: 'මුරපදය අවම වශයෙන් අක්ෂර 6ක් විය යුතුය.',
    errPasswordMismatch: 'මුරපද නොගැලපේ.',
    errInvalidResetLink: 'වලංගු නොවන හෝ අස්ථානගත සබැඳියකි. කරුණාකර නව සබැඳියක් ඉල්ලන්න.',
  },
  profileRedesign: {
    editBtn: 'සංස්කරණය',
    cancelBtn: 'අවලංගු කරන්න',
    cancelModalTitle: 'හමුවීම අවලංගු කරන්න',
    cancelModalDesc:
      '{{doctor}} සමඟ මෙම හමුවීම අවලංගු කිරීමට ඔබට විශ්වාසද? මෙම ක්‍රියාව ආපසු හැරවිය නොහැක.',
    cancelReasonLabel: 'අවලංගු කිරීමට හේතුව (විකල්ප)',
    cancelReasonPlaceholder: 'අවලංගු කිරීමට හේතුව සඳහන් කරන්න...',
    keepAppointment: 'හමුවීම තබාගන්න',
    confirmCancellation: 'අවලංගු කිරීම තහවුරු කරන්න',
    editModalTitle: 'හමුවීම සංස්කරණය කරන්න',
    selectNewDate: 'නව දිනය තෝරන්න',
    selectNewTime: 'නව වේලාව තෝරන්න',
    discardChanges: 'වෙනස්කම් ඉවතලන්න',
    saveChanges: 'වෙනස්කම් සුරකින්න',
  },
  chatbot: {
    title: 'Ovi',
    statusOnline: 'සබැඳි · OvaCare මාර්ගෝපදේශිකාව',
    tooltip: 'ආයුබෝවන්, මම Ovi! PCOS ගැන උදව් අවශ්‍යද?',
    clearChat: 'සංවාදය මකන්න',
    minimize: 'කුඩා කරන්න',
    close: 'වසන්න',
    openAssistant: 'OvaCare සහායිකා Ovi විවෘත කරන්න',
    dismissPrompt: 'පණිවිඩය ඉවත් කරන්න',
    disclaimer: 'අධ්‍යාපනික සහාය සඳහා පමණි — වෛද්‍ය උපදෙස් හෝ රෝග විනිශ්චයක් නොවේ.',
    welcome:
      'ආයුබෝවන්! 🌸 මම Ovi, ඔබේ OvaCare සහායිකාව. PCOS ගැන අවබෝධ කරගැනීමට, අපගේ වේදිකාව ගවේෂණය කිරීමට සහ ඔබේ ප්‍රශ්නවලට පිළිතුරු දීමට මම මෙහි සිටිමි.',
    suggestedLabel: 'යෝජිත ප්‍රශ්න',
    suggestedQuestions: [
      'PCOS යනු කුමක්ද?',
      'මගේ රෝග ලක්ෂණ තේරුම් ගන්න',
      'AI ස්කෑන් ක්‍රියා කරන්නේ කෙසේද?',
      'විශේෂඥ වෛද්‍යවරයෙකු සොයන්න',
    ],
    placeholder: 'PCOS, ස්කෑන්, හෝ වෛද්‍යවරුන් ගැන Ovi ගෙන් අසන්න...',
    send: 'පණිවිඩය යවන්න',
    urgentHeader: 'හදිසි උපකාරක තොරතුරු',
    justNow: 'දැන්',
    replies: {
      urgent:
        'ඔබ හදිසි වෛද්‍ය හෝ මානසික අර්බුදකාරී තත්ත්වයක සිටින බව පෙනේ. කරුණාකර වහාම වෘත්තීය උපකාර ලබාගන්න:\n\n• වෛද්‍ය හදිසි අවස්ථා (ශ්‍රී ලංකාව): 1990 (සුව සැරිය ගිලන් රථය) අමතන්න හෝ ළඟම ඇති හදිසි ප්‍රතිකාර ඒකකයට යන්න.\n• මානසික සහාය (ශ්‍රී ලංකාව): 1926 (ජාතික මානසික සෞඛ්‍ය උපකාරක සේවාව) හෝ සුමිත්‍රයෝ +94 11 269 2909 අමතන්න.\n\nOvi හට හදිසි ප්‍රතිකාර හෝ වෛද්‍ය රෝග විනිශ්චය සැපයිය නොහැක.',
      systemRestricted:
        'කණගාටුයි, ML වැඩපිළිවෙළ ක්‍රියාත්මක කිරීමට, පද්ධති විධාන හෝ කේත ධාවනය කිරීමට, ආකෘති වෙනස් කිරීමට හෝ පසුබිම් පද්ධති කටයුතු කිරීමට මට අවසර නොමැත (සීමා කර ඇත).\n\nOvi ලෙස මට PCOS අධ්‍යාපන තොරතුරු, OvaCare විශේෂාංග පැහැදිලි කිරීම සහ AI ස්කෑන් හෝ විශේෂඥ නාමාවලිය වෙත මගපෙන්වීම පමණක් කළ හැකිය.',
      whoBuiltYou:
        'මම කාන්තාවක් විසින් අනෙකුත් කාන්තාවන් වෙනුවෙන් නිර්මාණය කරන ලද්දකි 💜 — ප්‍රජනන සෞඛ්‍ය සහ PCOS පිළිබඳ පැහැදිලි, පහසු මගපෙන්වීමක් ලබාදීම සඳහා ආදරයෙන් නිර්මාණය කර ඇත.',
      greeting:
        'ආයුබෝවන්! 🌸 මම හොඳින් ඉන්නවා, අහපු එකට ස්තූතියි! ඔයාට අද කොහොමද? නිකන් කතා කරන්න හෝ PCOS ගැන දෙයක් අහන්න ඕනෙ නම් මම මෙහි ඉන්නවා.',
      thanks: 'ඔබට බොහොම ස්තූතියි! 💜 ඕනෑම වේලාවක උදව්වක් අවශ්‍ය වුණොත් මට කතා කරන්න.',
      goodbye: 'හොඳින් පරිස්සමින් ඉන්න! 🌸 ඕනෑම වේලාවක නැවත කතා කරන්න එන්න.',
      diagnosisBoundary:
        'මට PCOS රෝග විනිශ්චය කිරීමට හෝ ඖෂධ නිර්දේශ කිරීමට නොහැකිය. නිල PCOS විනිශ්චයක් සඳහා සුදුසුකම් ලත් වෛද්‍යවරයෙකු ඔබේ වෛද්‍ය ඉතිහාසය, හෝමෝන රුධිර පරීක්ෂණ සහ අල්ට්‍රාසවුන්ඩ් පරීක්ෂා කළ යුතුය (Rotterdam නිර්ණායක අනුව).\n\nඅධ්‍යාපනික මාර්ගෝපදේශ බැලීමට, AI සහාය ලත් සාරාංශයක් සකස් කිරීමට සහ විශේෂඥ වෛද්‍යවරයෙකු සොයාගැනීමට ඔබට OvaCare භාවිතා කළ හැකිය.',
      whatIsPcos:
        'බහුකෝෂික ඩිම්බකෝෂ සින්ඩ්‍රෝමය (PCOS) යනු ප්‍රජනන වයසේ කාන්තාවන්ට බහුලව බලපාන හෝමෝන තත්ත්වයකි. වෛද්‍යවරුන් සාමාන්‍යයෙන් Rotterdam නිර්ණායක තුනක් ඇගයීමට ලක් කරයි:\n\n1. අක්‍රමවත් හෝ නොමැති ඔසප් චක්‍ර\n2. ඇන්ඩ්‍රොජන් හෝමෝන වැඩිවීමේ ලක්ෂණ (කුරුලෑ, අධික රෝම වර්ධනය හෝ රුධිර පරීක්ෂණ ප්‍රතිඵල)\n3. අල්ට්‍රාසවුන්ඩ් පරීක්ෂාවේදී පෙනෙන බහුකෝෂික ඩිම්බකෝෂ ව්‍යුහය\n\nනිවැරදි වෛද්‍ය උපදෙස්, පෝෂණය සහ ජීවන රටාවෙන් PCOS පාලනය කළ හැකිය. නිල විනිශ්චය වෛද්‍යවරයෙකු විසින් පමණක් කළ යුතුය.',
      symptoms:
        'PCOS හා සම්බන්ධ පොදු රෝග ලක්ෂණ අතර අක්‍රමවත් ඔසප් වීම, දිගටම පවතින කුරුලෑ, මුහුණේ හෝ ශරීරයේ අධික රෝම වර්ධනය, හිසකෙස් තුනී වීම, බර වෙනස්වීම්, තෙහෙට්ටුව සහ මනෝභාවයේ වෙනස්කම් ඇතුළත් වේ.\n\nතයිරොයිඩ් වැනි වෙනත් තත්ත්වයන්ද මෙවැනි ලක්ෂණ ඇති කළ හැකි බැවින්, ඔබේ චක්‍රය සටහන් කර නාරිවේද හෝ අන්තරාසර්ග වෛද්‍යවරයෙකු සමඟ සාකච්ඡා කිරීම හොඳම පියවරයි.',
      aiScan:
        'OvaCare AI ස්කෑන් ක්‍රියාවලිය සරල පියවර 4කින් සමන්විත වේ:\n\n1. ශ්‍රෝණි අල්ට්‍රාසවුන්ඩ් රූපයක් උඩුගත කරන්න (JPG, PNG, හෝ WebP, උපරිම 10 MB).\n2. අපගේ EfficientNetB4 ආකෘතිය සහ කෝෂිකා හඳුනාගැනීමේ පද්ධතිය එය විශ්ලේෂණය කරයි.\n3. ප්‍රතිඵලයට බලපෑ ප්‍රදේශ පෙන්වන Grad-CAM දෘශ්‍ය සිතියමක් සකසයි.\n4. වෛද්‍යවරයා සමඟ බෙදාගත හැකි සරල සාරාංශයක් සහ PDF වාර්තාවක් ඔබට ලැබේ.\n\nසියලු AI ප්‍රතිඵල තීරණ-සහාය සඳහා පමණි — ස්ථිර රෝග විනිශ්චයක් නොවේ.',
      doctors:
        'විශේෂඥතාව, නගරය සහ භාෂාව (ඉංග්‍රීසි, සිංහල, දෙමළ) අනුව ප්‍රසව හා නාරිවේද (VOG), අන්තරාසර්ග සහ සශ්‍රීකත්ව වෛද්‍යවරුන් සොයාගැනීමට අපගේ විශේෂඥ නාමාවලිය භාවිතා කරන්න.\n\nමෙහි දැක්වෙන හමුවීම් වේලාවන් ප්‍රදර්ශනය සඳහා පමණක් වන අතර Doc990 හෝ රෝහල් හරහා වෛද්‍ය විස්තර තහවුරු කළ හැකිය.',
      lifestyle:
        'අඩු-GI සම්පූර්ණ ආහාර (රතු බත්, රනිල, පලා වර්ග), නිතිපතා ශක්ති වර්ධන ව්‍යායාම, මෘදු හෘද ව්‍යායාම සහ සුවදායී නින්ද PCOS හෝමෝන සමතුලිතතාවයට උපකාරී වේ.\n\nඅපගේ අධ්‍යාපන මධ්‍යස්ථානයේ බාගත කළ හැකි දින 7 ශ්‍රී ලාංකීය ආහාර සැලැස්මක් සහ සති 4 ව්‍යායාම වැඩසටහනක් ඇත.',
      privacy:
        'OvaCare හි ඔබේ පෞද්ගලිකත්වයට ප්‍රමුඛත්වය දෙනු ලැබේ. උඩුගත කිරීම් සංකේතාංකනය කෙරෙන අතර අල්ට්‍රාසවුන්ඩ් රූප ගබඩා කරන්නේද නැද්ද යන්න ඔබේ පැතිකඩ පෞද්ගලිකත්ව සැකසුම්වලින් පාලනය කළ හැකිය.',
      fallback:
        'PCOS ගැන තේරුම් ගැනීමට, OvaCare AI අල්ට්‍රාසවුන්ඩ් විශ්ලේෂණය සහ Grad-CAM වාර්තා පැහැදිලි කිරීමට, පෝෂණ හා ව්‍යායාම මාර්ගෝපදේශ වෙත යොමු කිරීමට හෝ විශේෂඥ වෛද්‍යවරයෙකු සොයාගැනීමට මට උදව් කළ හැකිය.\n\nඔබ දැනගැනීමට කැමති කුමක්ද? (සටහන: මෙය අධ්‍යාපනික මගපෙන්වීමක් පමණි.)',
    },
    actions: {
      crisisResources: 'හදිසි උපකාරක සම්පත් බලන්න',
      findSpecialist: 'විශේෂඥයෙකු සොයන්න',
      readDiagnosisGuide: 'විනිශ්චය මාර්ගෝපදේශය කියවන්න',
      exploreEducation: 'අධ්‍යාපන මධ්‍යස්ථානය බලන්න',
      startAiScan: 'AI ස්කෑන් අරඹන්න',
      symptomsAnd3d: 'රෝග ලක්ෂණ සහ 3D ආකෘතිය',
      openScanWorkspace: 'AI ස්කෑන් වැඩබිම විවෘත කරන්න',
      browseDirectory: 'විශේෂඥ නාමාවලිය බලන්න',
      nutritionAndExercise: 'පෝෂණ සහ ව්‍යායාම මාර්ගෝපදේශ',
      goToScan: 'AI ස්කෑන් වෙත යන්න',
    },
  },
};

export const redesignTa = {
  navbar: {
    myProfileDashboard: 'எனது சுயவிவரம் & டாஷ்போர்டு',
    signOut: 'வெளியேறு',
    login: 'உள்நுழை',
    signup: 'பதிவு செய்',
    servingSriLanka: 'இலங்கை சுகாதார சேவைக்காக',
    openMenu: 'வழிசெலுத்தல் மெனுவை திற',
    closeMenu: 'வழிசெலுத்தல் மெனுவை மூடு',
    userMenu: 'பயனர் மெனு',
  },
  footer: {
    clinicalDisclaimer:
      'OvaCare AI உதவியுடன் கூடிய கல்வி மற்றும் முடிவு-ஆதரவு தகவல்களை மட்டுமே வழங்குகிறது. இது மருத்துவ நோயறிதல் அல்ல; தகுதிவாய்ந்த மருத்துவரின் ஆலோசனை அல்லது சிகிச்சைக்கு மாற்றாகாது. மருத்துவ மதிப்பீட்டிற்கு எப்போதும் மகளிர் நல நிபுணரை அணுகவும்.',
    encryptedUploads: 'குறியாக்கப்பட்ட பதிவேற்றங்கள்',
    userControlledDeletion: 'ஸ்கேன்களை நீக்கும் உரிமை உங்களிடம்',
    decisionSupportOnly: 'முடிவு-ஆதரவுக்கு மட்டுமே',
  },
  homeRedesign: {
    heroBadge: 'AI உதவியுடன் கூடிய இனப்பெருக்க சுகாதார தளம்',
    heroTitleBefore: 'உங்கள்',
    heroTitleHighlight: 'இனப்பெருக்க ஆரோக்கியத்தை',
    heroTitleAfter: 'நம்பிக்கையுடன் புரிந்துகொள்ளுங்கள்',
    heroSubtitle:
      'அல்ட்ராசவுண்ட் ஸ்கேனை பதிவேற்றி, தெளிவான எளிய அறிக்கையைப் பெற்று, அடுத்த கட்டத்திற்கு நிபுணரைக் கண்டறியுங்கள்.',
    startFreeAnalysis: 'இலவச பகுப்பாய்வைத் தொடங்கு',
    learnAboutPcos: 'PCOS பற்றி அறிந்துகொள்',
    trustEncrypted: 'குறியாக்கப்பட்ட பதிவேற்றம்',
    trustDelete: 'உங்கள் ஸ்கேனை நீக்கலாம்',
    trustNotDiagnosis: 'மருத்துவ நோயறிதல் அல்ல',
    previewTitle: 'மாதிரி அல்ட்ராசவுண்ட் முன்னோட்டம்',
    sampleOnly: 'மாதிரி மட்டுமே',
    illustrativeMarkers: 'மாதிரி நுண்ணறை குறியீடுகள்',
    sampleReportStatus: 'மாதிரி அறிக்கை நிலை',
    illustrativeSummaryReady: 'மாதிரி சுருக்கம் தயார்',
    visualReview: 'காட்சி மதிப்பாய்வு',
    heroDisclaimerLabel: 'மாதிரி காட்சி மட்டுமே:',
    heroDisclaimerText:
      'விளக்கத்திற்காக மட்டுமே காட்டப்பட்டுள்ளது. AI பகுப்பாய்வு மருத்துவ ஆலோசனைக்கு உதவும்; இது மருத்துவ நோயறிதல் அல்ல.',
    howItWorksEyebrow: 'எளிய செயல்முறை',
    howItWorksTitle: 'OvaCare எவ்வாறு செயல்படுகிறது',
    howItWorksSubtitle:
      'அல்ட்ராசவுண்ட் படத்தை பதிவேற்றுவதிலிருந்து உங்கள் மருத்துவருக்கான தெளிவான கேள்விகளைத் தயாரிப்பது வரை.',
    steps: [
      {
        number: '01',
        title: 'ஸ்கேனை பதிவேற்றுங்கள்',
        description:
          'உங்கள் இடுப்பு அல்ட்ராசவுண்ட் படத்தை (JPG அல்லது PNG) பதிவேற்றவும். பதிவேற்றங்கள் குறியாக்கப்பட்டு தானாக சரிபார்க்கப்படும்.',
      },
      {
        number: '02',
        title: 'AI பகுப்பாய்வு',
        description:
          'எங்கள் ஆழமான கற்றல் மாதிரி கருப்பை அமைப்பை ஆய்வு செய்து முக்கிய பகுதிகளைக் காட்டும் Grad-CAM வரைபடத்தை உருவாக்குகிறது.',
      },
      {
        number: '03',
        title: 'முடிவுகளைப் பெறுங்கள்',
        description:
          'நுண்ணறை குறியீடுகள், வரம்புகள் மற்றும் பதிவிறக்கக்கூடிய PDF அறிக்கையுடன் தெளிவான காட்சி அறிக்கையைப் பாருங்கள்.',
      },
      {
        number: '04',
        title: 'நடவடிக்கை எடுங்கள்',
        description:
          'ஆதாரபூர்வமான PCOS வழிகாட்டிகளைப் படித்து, மருத்துவ உறுதிப்படுத்தலுக்கு மகளிர் நல நிபுணரைத் தொடர்புகொள்ளுங்கள்.',
      },
    ],
    reportPreviewEyebrow: 'மாதிரி அறிக்கை முன்னோட்டம்',
    reportPreviewTitle: 'தெளிவான, எளிய மொழி காட்சி அறிக்கைகள்',
    reportPreviewSubtitle:
      'பதிவேற்றுவதற்கு முன் OvaCare பகுப்பாய்வு அறிக்கையில் என்ன இடம்பெறும் என்பதைப் பாருங்கள். ஒவ்வொரு தகவலும் எளிமையாக விளக்கப்பட்டுள்ளது.',
    reportPreviewBanner: 'மாதிரி எடுத்துக்காட்டு — உண்மையான நோயாளி அறிக்கை அல்ல',
    reportPreviewCardTitle: 'மாதிரி கருப்பை அல்ட்ராசவுண்ட் சுருக்கம்',
    tryWithYourScan: 'உங்கள் ஸ்கேனுடன் முயற்சிக்கவும்',
    originalScanSample: 'அசல் ஸ்கேன் (மாதிரி)',
    gradCamAttention: 'Grad-CAM கவனம்',
    illustrativePatternLabel: 'மாதிரி அமைப்பு',
    illustrativePatternValue: 'பல்கட்டி (Polycystic) அறிகுறிகள்',
    follicleEstimateLabel: 'நுண்ணறை மதிப்பீடு',
    follicleEstimateValue: '14 கண்டறியப்பட்டது (மாதிரி)',
    morphologyNoteLabel: 'அமைப்பு குறிப்பு',
    morphologyNoteValue: 'புறவிளிம்பு பரவல்',
    plainLanguageTitle: 'எளிய மொழி விளக்கம்',
    plainLanguageBody:
      'Grad-CAM கவன வரைபடம் பல சிறிய நுண்ணறைகள் அடையாளம் காணப்பட்ட பகுதிகளைக் காட்டுகிறது. பதிவிறக்கக்கூடிய PDF அறிக்கை உங்கள் மருத்துவ ஆலோசனையில் இதைப் பகிர உதவுகிறது.',
    limitationsTitle: 'முக்கிய வரம்புகள்',
    limitationsBody:
      'அல்ட்ராசவுண்ட் தோற்றம் மட்டும் PCOS-ஐ உறுதிப்படுத்தாது. படத் தரம், கோணம் மற்றும் இரைச்சல் தானியங்கி எண்ணிக்கையை பாதிக்கலாம்.',
    nextStepsTitle: 'பரிந்துரைக்கப்பட்ட அடுத்த படிகள்',
    nextStepsBody:
      'இரத்தப் பரிசோதனைகள் மற்றும் மருத்துவ வரலாற்றை மதிப்பாய்வு செய்ய உங்கள் அசல் ஸ்கேன் மற்றும் PDF அறிக்கையை மகளிர் நல மருத்துவரிடம் காட்டுங்கள்.',
    bentoEyebrow: 'தள திறன்கள்',
    bentoTitle: 'ஏன் OvaCare-ஐ தேர்வு செய்ய வேண்டும்',
    bentoSubtitle:
      'அல்ட்ராசவுண்ட் முடிவுகளைப் புரிந்துகொள்ள, PCOS பற்றி அறிய மற்றும் தகுதிவாய்ந்த மருத்துவரைக் கண்டறிய தேவையான அனைத்தும் ஒரே இடத்தில்.',
    bentoScanTitle: 'AI உதவியுடன் ஸ்கேன் பகுப்பாய்வு',
    bentoScanDesc:
      'EfficientNetB4 நரம்பியல் வலையமைப்பு, OpenCV நுண்ணறை கண்டறிதல் மற்றும் Grad-CAM விளக்கத்துடன் சில நொடிகளில் அமைப்பு முறைகளைக் கண்டறிய உதவுகிறது.',
    bentoReportsTitle: 'காட்சி மற்றும் பகிரக்கூடிய அறிக்கைகள்',
    bentoReportsDesc:
      'அசல் மற்றும் கவன வரைபடங்களை அருகருகே பார்த்து, மருத்துவ சந்திப்பிற்கு ஒரே கிளிக்கில் PDF பதிவிறக்கம் செய்யலாம்.',
    bentoReportsCta: 'AI ஸ்கேன் பகுதியைத் திற',
    bentoEduTitle: 'PCOS கல்வி நூலகம்',
    bentoEduDesc:
      'ஊடாடும் 3D கருப்பை ஒப்பீடு, இலங்கை உணவு முறைக்கு ஏற்ற ஊட்டச்சத்து வழிகாட்டிகள், உடற்பயிற்சி திட்டங்கள் மற்றும் ஆங்கிலம், சிங்களம், தமிழ் வளங்கள்.',
    bentoEduCta: 'கல்வி மையத்தைப் பார்வையிடு',
    bentoDoctorsTitle: 'நிபுணர் தேடல் & பராமரிப்பு வழிகாட்டல்',
    bentoDoctorsDesc:
      'நகரம், நிபுணத்துவம் மற்றும் பேசும் மொழி ஆகியவற்றின் அடிப்படையில் மகளிர் நல, நாளமில்லா சுரப்பி மற்றும் கருவுறுதல் நிபுணர்களை எளிதாகக் கண்டறியுங்கள்.',
    bentoDoctorsMeta: 'நிபுணத்துவம், இடம் & மொழி வாரியாக வடிகட்டுக',
    bentoDoctorsCta: 'நிபுணரைக் கண்டறி',
    eduPreviewEyebrow: 'அறிவு நூலகம்',
    eduPreviewTitle: 'PCOS கல்வி & வழிகாட்டிகள்',
    exploreAllArticles: 'அனைத்து கட்டுரைகளையும் பார்',
    readGuide: 'வழிகாட்டியைப் படி',
    eduArticles: [
      {
        category: 'அறிகுறிகள் & நோயறிதல்',
        title: 'PCOS மற்றும் Rotterdam அளவுகோல்களைப் புரிந்துகொள்ளுதல்',
        description:
          'மருத்துவர்கள் ஹார்மோன் அளவுகள், மாதவிடாய் சுழற்சி மற்றும் அல்ட்ராசவுண்ட் அமைப்பை எவ்வாறு இணைந்து மதிப்பிடுகிறார்கள் என்பதை அறிக.',
        readTime: '6 நிமிட வாசிப்பு',
      },
      {
        category: 'ஊட்டச்சத்து',
        title: 'ஹார்மோன் சமநிலைக்கான குறைந்த-GI இலங்கை உணவுகள்',
        description:
          'இன்சுலின் உணர்திறனை மேம்படுத்த சிவப்பு அரிசி, பருப்பு வகைகள் மற்றும் கீரைகள் கொண்ட எளிய தினசரி உணவு மாற்றங்கள்.',
        readTime: '5 நிமிட வாசிப்பு',
      },
      {
        category: 'உடற்பயிற்சி & நலன்',
        title: 'PCOS-க்கான வலிமை மற்றும் மென்மையான உடற்பயிற்சிகள்',
        description:
          'மன அழுத்த ஹார்மோனை உயர்த்தாமல் வளர்சிதை மாற்ற ஆரோக்கியத்தை மேம்படுத்தும் வாராந்திர உடற்பயிற்சி வழிகாட்டி.',
        readTime: '4 நிமிட வாசிப்பு',
      },
    ],
    doctorPreviewEyebrow: 'நிபுணர் அடைவு',
    doctorPreviewTitle: 'பெண்கள் சுகாதார நிபுணர்களுடன் இணையுங்கள்',
    doctorPreviewDesc:
      'AI பகுப்பாய்வு முதல் படி மட்டுமே. உங்கள் அல்ட்ராசவுண்ட் மற்றும் அறிகுறிகளை தகுதிவாய்ந்த மருத்துவருடன் ஆலோசிக்க எங்கள் நிபுணர் அடைவைப் பாருங்கள்.',
    browseDirectory: 'நிபுணர் அடைவைப் பார்',
    specialistHighlights: [
      {
        role: 'மகப்பேறு & மகளிர் நல மருத்துவம் (VOG)',
        focus: 'அல்ட்ராசவுண்ட் மதிப்பாய்வு, சுழற்சி ஒழுங்குபடுத்தல் & முழுமையான PCOS பராமரிப்பு',
        locations: 'கொழும்பு, கண்டி, சிலாபம்',
      },
      {
        role: 'இனப்பெருக்க நாளமில்லா சுரப்பி மருத்துவம்',
        focus: 'இன்சுலின் எதிர்ப்பு, ஆண்ட்ரோஜன் அளவு & வளர்சிதை மாற்ற மேலாண்மை',
        locations: 'கொழும்பு & தொலைமருத்துவம்',
      },
      {
        role: 'கருவுறுதல் & IVF நிபுணர்கள்',
        focus: 'கருமுட்டை ஆதரவு, குடும்பத் திட்டமிடல் & இனப்பெருக்க வழிகாட்டல்',
        locations: 'கொழும்பு & முக்கிய மருத்துவமனைகள்',
      },
    ],
    trustEyebrow: 'தனியுரிமை & பொறுப்பான AI',
    trustTitle: 'தனியுரிமை, தெளிவு மற்றும் மருத்துவப் பொறுப்புடன் வடிவமைக்கப்பட்டது',
    trustSubtitle:
      'உங்கள் சுகாதார படங்கள் தனிப்பட்டவை. சம்மதம், வெளிப்படைத்தன்மை மற்றும் பாதுகாப்பான மருத்துவ எல்லைகளை மையமாகக் கொண்டு OvaCare உருவாக்கப்பட்டுள்ளது.',
    trustCards: [
      {
        title: 'குறியாக்கப்பட்ட பதிவேற்றம் & சம்மதம்',
        description:
          'அல்ட்ராசவுண்ட் கோப்புகள் குறியாக்கப்பட்ட இணைப்பு வழியாக அனுப்பப்படுகின்றன. ஸ்கேன் படங்களைச் சேமிப்பதா என்பதை உங்கள் சுயவிவர அமைப்புகளில் நீங்களே கட்டுப்படுத்தலாம்.',
      },
      {
        title: 'வெளிப்படையான AI விளக்கம்',
        description:
          'OvaCare முடிவுகளுடன் Grad-CAM காட்சி வரைபடங்களை வழங்குகிறது; தானியங்கி எண்ணிக்கை நிச்சயமற்றதாக இருந்தால் அதையும் தெளிவாகக் குறிப்பிடுகிறது.',
      },
      {
        title: 'முடிவு-ஆதரவு மட்டுமே — நோயறிதல் அல்ல',
        description:
          'OvaCare ஒருபோதும் மருத்துவருக்கு மாற்றாகாது. நிபுணர் சந்திப்பில் தெளிவான கேள்விகளைக் கேட்க இந்த அறிக்கைகள் உதவுகின்றன.',
      },
    ],
    finalCtaTitle: 'உங்கள் அல்ட்ராசவுண்டை தெளிவாகப் புரிந்துகொள்ள தயாரா?',
    finalCtaSubtitle:
      'இன்றே தனிப்பட்ட AI ஸ்கேன் பகுப்பாய்வைத் தொடங்குங்கள் அல்லது எங்கள் PCOS அறிவு நூலகத்தை ஆராயுங்கள்.',
    finalCtaSecondary: 'நிபுணரைக் கண்டறி',
  },
  scanRedesign: {
    workspaceBadge: 'AI அல்ட்ராசவுண்ட் பகுதி',
    steps: {
      upload: 'பதிவேற்று',
      validate: 'சரிபார்',
      analyze: 'பகுப்பாய்வு',
      report: 'அறிக்கை',
    },
    browseFiles: 'கோப்புகளைத் தேர்',
    maxSizeBadge: 'அதிகபட்சம் 10 MB',
    privacyBar: 'குறியாக்கப்பட்ட பரிமாற்றம் · எப்போதும் நீக்கலாம் · மருத்துவ நோயறிதல் அல்ல',
    processedBy: 'OvaCare AI இயந்திரம் மூலம் செயலாக்கப்படுகிறது',
    replace: 'மாற்று',
    removeScan: 'ஸ்கேனை நீக்கு',
    readyTitle: 'AI பகுப்பாய்வுக்குத் தயார்',
    readyDesc:
      'உங்கள் ஸ்கேன் வடிவம் மற்றும் அளவு சரிபார்ப்பில் தேர்ச்சி பெற்றது. எளிய சுருக்கம் மற்றும் Grad-CAM வரைபடத்தைப் பெற பகுப்பாய்வைத் தொடங்குங்கள்.',
    clinicalNoteLabel: 'மருத்துவக் குறிப்பு:',
    clinicalNoteBody:
      'AI வெளியீடு முடிவு-ஆதரவு தகவல் மட்டுமே; இது தகுதிவாய்ந்த மருத்துவரின் நோயறிதலுக்கு மாற்றாகாது.',
    chooseDifferent: 'வேறு படத்தைத் தேர்ந்தெடு',
    analyzingTitle: 'அல்ட்ராசவுண்ட் படம் பகுப்பாய்வு செய்யப்படுகிறது…',
    analyzingDesc:
      'EfficientNetB4 பகுப்பாய்வு, நுண்ணறை மதிப்பீடு மற்றும் Grad-CAM கவன வரைபடம் உருவாக்கப்படுகிறது. இதற்கு சில வினாடிகள் ஆகும்.',
    analyzingSteps: [
      'அல்ட்ராசவுண்ட் படத்தை முன்செயலாக்கம் செய்தல்',
      'நரம்பியல் வலையமைப்பு அம்சப் பகுப்பாய்வு',
      'Grad-CAM கவன வரைபடம் & சுருக்கத்தை உருவாக்குதல்',
    ],
    completeBadge: 'AI பகுப்பாய்வு முடிந்தது',
    reportTitle: 'உங்கள் அல்ட்ராசவுண்ட் முடிவு-ஆதரவு அறிக்கை',
    reportSubtitle:
      'காட்சி கவன வரைபடம், அமைப்பு குறியீடுகள் மற்றும் பரிந்துரைக்கப்பட்ட மருத்துவ படிகளை கீழே பாருங்கள்.',
    disclaimerLabel: 'முடிவு-ஆதரவுக்கு மட்டுமே — மருத்துவ நோயறிதல் அல்ல:',
    disclaimerBody:
      'இந்த AI முடிவுகள் தகுதிவாய்ந்த மகளிர் நல அல்லது கதிரியக்க மருத்துவருடன் ஆலோசிக்க உதவுவதற்காக மட்டுமே. மருத்துவ PCOS நோயறிதலுக்கு அறிகுறிகள், ஹார்மோன் பரிசோதனைகள் மற்றும் மருத்துவர் மதிப்பாய்வு அவசியம்.',
    visualCardTitle: 'ஸ்கேன் & கவன காட்சிப்படுத்தல்',
    layerLabel: 'அடுக்கு',
    originalScan: 'அசல் ஸ்கேன்',
    gradCamOverlay: 'Grad-CAM வரைபடம்',
    gradCamUnavailable: 'இந்தப் படத்திற்கு Grad-CAM காட்சிப்படுத்தல் கிடைக்கவில்லை.',
    patternAssessment: 'AI அமைப்பு மதிப்பீடு',
    estimatedBadge: '~மதிப்பீடு',
    estimatedTooltip:
      'அல்ட்ராசவுண்ட் இரைச்சல் காரணமாக தானியங்கி எண்ணிக்கையின் நம்பகத்தன்மை குறைவாக இருக்கலாம். கதிரியக்க மருத்துவரிடம் உறுதிப்படுத்தவும்.',
    nextActions: 'அடுத்த நடவடிக்கைகள்',
    retry: 'மீண்டும் முயற்சி',
    errUnsupportedType:
      'ஆதரிக்கப்படாத கோப்பு வகை. தயவுசெய்து JPG, PNG, அல்லது WebP படத்தைப் பதிவேற்றவும்.',
    errFileTooLarge:
      'கோப்பு மிகவும் பெரியது ({{size}} MB). அதிகபட்ச அனுமதிக்கப்பட்ட அளவு {{max}} MB.',
    errAnalysisFailed:
      'பகுப்பாய்வை முடிக்க முடியவில்லை ({{error}}). தெளிவான அல்ட்ராசவுண்ட் படத்துடன் மீண்டும் முயற்சிக்கவும்.',
    pdfSuccess: 'PDF அறிக்கை வெற்றிகரமாக பதிவிறக்கப்பட்டது.',
    pdfFailed: 'PDF அறிக்கையை உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
    infoCards: [
      {
        title: 'தனியுரிமை பாதுகாப்பு',
        desc: 'பதிவேற்றங்கள் குறியாக்கப்படுகின்றன; ஸ்கேன் சேமிப்பு விருப்பத்தை உங்கள் சுயவிவரத்தில் கட்டுப்படுத்தலாம்.',
      },
      {
        title: 'விளக்கக்கூடிய AI',
        desc: 'Grad-CAM வெப்ப வரைபடங்கள் முடிவுக்குக் காரணமான அல்ட்ராசவுண்ட் பகுதிகளைக் காட்டுகின்றன.',
      },
      {
        title: 'மருத்துவர் சந்திப்புக்கான PDF',
        desc: 'உங்கள் மகளிர் நல அல்லது நாளமில்லா சுரப்பி மருத்துவர் சந்திப்பிற்கு எளிய சுருக்கத்தைப் பதிவிறக்கவும்.',
      },
    ],
  },
  educationRedesign: {
    libraryBadge: 'மருத்துவ அறிவு நூலகம்',
    featuredBadge: 'சிறப்பு வழிகாட்டி',
    readTimeSixMin: '6 நிமிட வாசிப்பு',
    readOverview: 'சுருக்கத்தைப் படி',
    browseResearch: 'ஆய்வு & கட்டுரைகளைப் பார்',
    ovary3dTitle: 'ஆரோக்கியமான கருப்பை vs PCOS கருப்பை',
    ovary3dSubtitle:
      'ஆரோக்கியமான கருப்பையும் PCOS கருப்பையும் எவ்வாறு வேறுபடுகின்றன என்பதைக் காட்டும் ஊடாடும் 3D மாதிரி.',
    loading3d: '3D மாதிரி ஏற்றப்படுகிறது…',
    educationalVideos: 'கல்வி காணொளிகள்',
  },
  doctorsRedesign: {
    directoryBadge: 'நிபுணர் அடைவு',
    demoNoticeLabel: 'மாதிரி அறிவிப்பு:',
    demoNoticeBody:
      'இங்கு காட்டப்பட்டுள்ள நேரங்கள் ஆராய்ச்சி மற்றும் விளக்கத்திற்காக உருவகப்படுத்தப்பட்டவை; இவை நேரடி மருத்துவமனை முன்பதிவுகள் அல்ல. மருத்துவர் விவரங்களை Doc990 அல்லது மருத்துவமனைகள் மூலம் நேரடியாகச் சரிபார்க்கலாம்.',
    demoProfile: 'மாதிரி சுயவிவரம்',
    demoSchedulingTitle: 'மாதிரி அட்டவணை அறிவிப்பு',
    demoSchedulingNote:
      'காட்டப்பட்டுள்ள நேரங்கள் விளக்கத்திற்கு மட்டுமே. நேரடி கிளினிக் நேரங்களை மருத்துவர் அல்லது Doc990 மூலம் உறுதிப்படுத்தவும்.',
    viewDoctorDetails: 'மருத்துவர் விவரங்களைப் பார்',
  },
  authRedesign: {
    loginHeroSubtitle:
      'உங்கள் சந்திப்புகள், தனியுரிமை அமைப்புகள் மற்றும் அல்ட்ராசவுண்ட் பகுப்பாய்வு அனைத்தையும் ஒரே பாதுகாப்பான இடத்தில் நிர்வகிக்கவும்.',
    forgotCheckInbox: 'உங்கள் மின்னஞ்சலைப் பாருங்கள்',
    forgotSentNote:
      '{{email}} பதிவு செய்யப்பட்டிருந்தால், கடவுச்சொல் மீட்டமைப்பு இணைப்பை அனுப்பியுள்ளோம். உங்கள் மின்னஞ்சலைச் சரிபார்க்கவும்.',
    forgotSpamNote:
      'கிடைக்கவில்லையா? Spam கோப்புறையைப் பார்க்கவும் அல்லது சில நிமிடங்களில் மீண்டும் முயற்சிக்கவும்.',
    backToSignIn: 'உள்நுழைவுக்குத் திரும்பு',
    forgotTitle: 'கடவுச்சொல் மறந்துவிட்டதா?',
    forgotSubtitle: 'உங்கள் கணக்கு மின்னஞ்சலை உள்ளிடவும்; மீட்டமைப்பு இணைப்பை அனுப்புவோம்.',
    forgotEmailLabel: 'மின்னஞ்சல் முகவரி',
    sendResetLink: 'மீட்டமைப்பு இணைப்பை அனுப்பு',
    resetTitle: 'கடவுச்சொல்லை மீட்டமைக்கவும்',
    resetSubtitle: '{{email}} கணக்கிற்கு புதிய கடவுச்சொல்லை உள்ளிடவும்.',
    resetUpdatedTitle: 'கடவுச்சொல் புதுப்பிக்கப்பட்டது!',
    resetUpdatedDesc:
      'உங்கள் கடவுச்சொல் வெற்றிகரமாக மாற்றப்பட்டது. இப்போது புதிய கடவுச்சொல்லுடன் உள்நுழையலாம்.',
    goToSignIn: 'உள்நுழைவு பக்கத்திற்குச் செல்',
    newPasswordLabel: 'புதிய கடவுச்சொல்',
    newPasswordPlaceholder: 'குறைந்தது 6 எழுத்துகள்',
    confirmPasswordLabel: 'கடவுச்சொல்லை உறுதிப்படுத்து',
    confirmPasswordPlaceholder: 'புதிய கடவுச்சொல்லை மீண்டும் உள்ளிடு',
    updatePassword: 'கடவுச்சொல்லைப் புதுப்பி',
    errEnterEmail: 'தயவுசெய்து உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
    errPasswordLength: 'கடவுச்சொல் குறைந்தது 6 எழுத்துகள் இருக்க வேண்டும்.',
    errPasswordMismatch: 'கடவுச்சொற்கள் பொருந்தவில்லை.',
    errInvalidResetLink: 'தவறான அல்லது காலாவதியான இணைப்பு. புதிய இணைப்பைக் கோரவும்.',
  },
  profileRedesign: {
    editBtn: 'திருத்து',
    cancelBtn: 'ரத்து செய்',
    cancelModalTitle: 'சந்திப்பை ரத்து செய்',
    cancelModalDesc:
      '{{doctor}} உடனான இந்த சந்திப்பை ரத்து செய்ய உறுதியாக உள்ளீர்களா? இதை மாற்ற முடியாது.',
    cancelReasonLabel: 'ரத்து செய்வதற்கான காரணம் (விருப்பம்)',
    cancelReasonPlaceholder: 'ரத்து செய்வதற்கான காரணத்தைத் தெரிவிக்கவும்...',
    keepAppointment: 'சந்திப்பைத் தக்கவை',
    confirmCancellation: 'ரத்து செய்வதை உறுதிப்படுத்து',
    editModalTitle: 'சந்திப்பைத் திருத்து',
    selectNewDate: 'புதிய தேதியைத் தேர்ந்தெடு',
    selectNewTime: 'புதிய நேரத்தைத் தேர்ந்தெடு',
    discardChanges: 'மாற்றங்களை நிராகரி',
    saveChanges: 'மாற்றங்களைச் சேமி',
  },
  chatbot: {
    title: 'Ovi',
    statusOnline: 'இணைப்பில் · OvaCare வழிகாட்டி',
    tooltip: 'வணக்கம், நான் Ovi! PCOS பற்றி உதவி வேண்டுமா?',
    clearChat: 'உரையாடலை அழி',
    minimize: 'சிறிதாக்கு',
    close: 'மூடு',
    openAssistant: 'OvaCare உதவியாளர் Ovi-ஐத் திற',
    dismissPrompt: 'அறிவிப்பை மூடு',
    disclaimer: 'கல்வி உதவிக்கு மட்டுமே — மருத்துவ ஆலோசனை அல்லது நோயறிதல் அல்ல.',
    welcome:
      'வணக்கம்! 🌸 நான் Ovi, உங்கள் OvaCare உதவியாளர். PCOS பற்றிப் புரிந்துகொள்ளவும், எங்கள் தளத்தைப் பயன்படுத்தவும், உங்கள் கேள்விகளுக்குப் பதிலளிக்கவும் நான் இங்கே உள்ளேன்.',
    suggestedLabel: 'பரிந்துரைக்கப்பட்ட கேள்விகள்',
    suggestedQuestions: [
      'PCOS என்றால் என்ன?',
      'எனது அறிகுறிகளைப் புரிந்துகொள்',
      'AI ஸ்கேன் எவ்வாறு செயல்படுகிறது?',
      'நிபுணரைக் கண்டறி',
    ],
    placeholder: 'PCOS, ஸ்கேன் அல்லது மருத்துவர்கள் பற்றி Ovi-யிடம் கேளுங்கள்...',
    send: 'செய்தி அனுப்பு',
    urgentHeader: 'அவசர உதவித் தகவல்',
    justNow: 'இப்போது',
    replies: {
      urgent:
        'நீங்கள் அவசர மருத்துவ அல்லது மனநல நிலையில் இருப்பதாகத் தெரிகிறது. உடனடியாக தொழில்முறை உதவியை நாடுங்கள்:\n\n• மருத்துவ அவசரம் (இலங்கை): 1990 (சுவ செரிய ஆம்புலன்ஸ்) அழைக்கவும் அல்லது அருகிலுள்ள அவசர சிகிச்சைப் பிரிவுக்குச் செல்லவும்.\n• மனநல உதவி (இலங்கை): 1926 (தேசிய மனநல உதவி எண்) அல்லது சுமித்ரயோ +94 11 269 2909 அழைக்கவும்.\n\nOvi அவசர சிகிச்சை அல்லது மருத்துவ நோயறிதலை வழங்க முடியாது.',
      systemRestricted:
        'மன்னிக்கவும், ML பணிப்பாய்வுகளை இயக்குவது, குறியீடு அல்லது கணினி கட்டளைகளைச் செயல்படுத்துவது, மாதிரிகளை மாற்றுவது அல்லது பின்புல கணினி செயல்பாடுகளை அணுகுவது எனக்குத் தடைசெய்யப்பட்டுள்ளது.\n\nOvi ஆக, என்னால் PCOS கல்வித் தகவல்கள், OvaCare அம்சங்களை விளக்குவது மற்றும் AI ஸ்கேன் அல்லது நிபுணர் அடைவுக்கு வழிகாட்டுவது மட்டுமே முடியும்.',
      whoBuiltYou:
        'நான் ஒரு பெண்ணால், மற்ற பெண்களுக்காக உருவாக்கப்பட்டவள் 💜 — தெளிவான மற்றும் எளிதில் அணுகக்கூடிய இனப்பெருக்க சுகாதாரம் மற்றும் PCOS வழிகாட்டலை வழங்க அக்கறையுடன் உருவாக்கப்பட்டது.',
      greeting:
        'வணக்கம்! 🌸 நான் நலமாக இருக்கிறேன், கேட்டதற்கு நன்றி! இன்று நீங்கள் எப்படி இருக்கிறீர்கள்? சாதாரணமாகப் பேசவோ அல்லது PCOS பற்றி எதுவும் கேட்கவோ நான் இங்கே இருக்கிறேன்.',
      thanks: 'மிக்க மகிழ்ச்சி! 💜 எப்போது உதவி தேவைப்பட்டாலும் தயங்காமல் என்னிடம் பேசுங்கள்.',
      goodbye:
        'உங்களை நன்றாகப் பார்த்துக்கொள்ளுங்கள்! 🌸 எப்போது வேண்டுமானாலும் மீண்டும் பேச வாருங்கள்.',
      diagnosisBoundary:
        'என்னால் PCOS நோயறிதல் செய்யவோ மருந்துகளைப் பரிந்துரைக்கவோ முடியாது. முறையான PCOS நோயறிதலுக்கு தகுதிவாய்ந்த மருத்துவர் உங்கள் மருத்துவ வரலாறு, ஹார்மோன் இரத்தப் பரிசோதனைகள் மற்றும் அல்ட்ராசவுண்ட் படத்தை (Rotterdam அளவுகோல்கள்) மதிப்பாய்வு செய்ய வேண்டும்.\n\nகல்வி வழிகாட்டிகளைப் படிக்கவும், AI ஸ்கேன் சுருக்கத்தைத் தயாரிக்கவும், மகளிர் நல நிபுணரைக் கண்டறியவும் OvaCare-ஐப் பயன்படுத்தலாம்.',
      whatIsPcos:
        'பாலிசிஸ்டிக் ஓவரி சிண்ட்ரோம் (PCOS) என்பது இனப்பெருக்க வயதுப் பெண்களைப் பாதிக்கும் பொதுவான ஹார்மோன் நிலையாகும். மருத்துவர்கள் பொதுவாக மூன்று Rotterdam அளவுகோல்களை மதிப்பிடுவார்கள்:\n\n1. ஒழுங்கற்ற அல்லது தவறிய மாதவிடாய்\n2. அதிக ஆண்ட்ரோஜன் அளவுகளின் அறிகுறிகள் (முகப்பரு, அதிக முடி வளர்ச்சி அல்லது ஆய்வக முடிவுகள்)\n3. அல்ட்ராசவுண்டில் தெரியும் பல்கட்டி கருப்பை அமைப்பு\n\nமருத்துவ வழிகாட்டல், ஊட்டச்சத்து மற்றும் வாழ்க்கை முறை மாற்றங்களால் PCOS-ஐ நன்கு நிர்வகிக்க முடியும். நோயறிதலை தகுதிவாய்ந்த மருத்துவர் மட்டுமே உறுதிப்படுத்த முடியும்.',
      symptoms:
        'PCOS-இன் பொதுவான அறிகுறிகளில் ஒழுங்கற்ற மாதவிடாய், தொடர் முகப்பரு, அதிக முக/உடல் முடி வளர்ச்சி, தலைமுடி மெலிதல், எடை மாற்றங்கள், சோர்வு மற்றும் மனநிலை மாற்றங்கள் அடங்கும்.\n\nதைராய்டு போன்ற பிற நிலைகளும் இதே போன்ற அறிகுறிகளை ஏற்படுத்தக்கூடும் என்பதால், உங்கள் சுழற்சியைக் குறித்து வைத்து மகளிர் நல அல்லது நாளமில்லா சுரப்பி மருத்துவரிடம் ஆலோசிப்பதே சிறந்த அடுத்த படியாகும்.',
      aiScan:
        'OvaCare AI ஸ்கேன் செயல்முறை 4 எளிய படிகளைக் கொண்டுள்ளது:\n\n1. இடுப்பு அல்ட்ராசவுண்ட் படத்தைப் பதிவேற்றவும் (JPG, PNG, அல்லது WebP, அதிகபட்சம் 10 MB).\n2. எங்கள் EfficientNetB4 மாதிரி மற்றும் நுண்ணறை கண்டறிதல் அமைப்பு படத்தை பகுப்பாய்வு செய்கிறது.\n3. முடிவுக்குக் காரணமான பகுதிகளைக் காட்டும் Grad-CAM கவன வரைபடம் உருவாக்கப்படுகிறது.\n4. மருத்துவருடன் பகிரக்கூடிய எளிய சுருக்கம் மற்றும் PDF அறிக்கையைப் பெறுவீர்கள்.\n\nஅனைத்து AI முடிவுகளும் முடிவு-ஆதரவுக்கு மட்டுமே — உறுதிப்படுத்தப்பட்ட நோயறிதல் அல்ல.',
      doctors:
        'நிபுணத்துவம், நகரம் மற்றும் மொழி (ஆங்கிலம், சிங்களம், தமிழ்) ஆகியவற்றின் அடிப்படையில் மகளிர் நல (VOG), நாளமில்லா சுரப்பி மற்றும் கருவுறுதல் நிபுணர்களை எங்கள் நிபுணர் அடைவில் தேடலாம்.\n\nஇங்கு காட்டப்பட்டுள்ள நேரங்கள் விளக்கத்திற்கு மட்டுமே; மருத்துவர் விவரங்களை Doc990 அல்லது மருத்துவமனைகள் மூலம் உறுதிப்படுத்தலாம்.',
      lifestyle:
        'குறைந்த-GI முழு உணவுகள் (சிவப்பு அரிசி, பருப்பு, கீரைகள்), வழக்கமான வலிமைப் பயிற்சி, மென்மையான உடற்பயிற்சி மற்றும் நல்ல தூக்கம் ஆகியவை PCOS ஹார்மோன் சமநிலைக்குப் பெரிதும் உதவும்.\n\nஎங்கள் கல்வி மையத்தில் பதிவிறக்கக்கூடிய 7-நாள் இலங்கை PCOS உணவுத் திட்டம் மற்றும் 4-வார உடற்பயிற்சித் திட்டம் உள்ளது.',
      privacy:
        'OvaCare-இல் உங்கள் தனியுரிமை முதன்மையானது. பதிவேற்றங்கள் குறியாக்கப்படுகின்றன; அல்ட்ராசவுண்ட் படங்களைச் சேமிப்பதா வேண்டாமா என்பதை உங்கள் சுயவிவர தனியுரிமை அமைப்புகளில் எப்போதும் கட்டுப்படுத்தலாம்.',
      fallback:
        'PCOS பற்றிப் புரிந்துகொள்ளவும், OvaCare AI அல்ட்ராசவுண்ட் பகுப்பாய்வு மற்றும் Grad-CAM அறிக்கைகளை விளக்கவும், ஊட்டச்சத்து & உடற்பயிற்சி வழிகாட்டிகளைப் பரிந்துரைக்கவும் அல்லது நிபுணரைக் கண்டறியவும் என்னால் உதவ முடியும்.\n\nநீங்கள் எதைப் பற்றி அறிய விரும்புகிறீர்கள்? (குறிப்பு: இது கல்வி வழிகாட்டல் மட்டுமே.)',
    },
    actions: {
      crisisResources: 'அவசர உதவி வளங்களைப் பார்',
      findSpecialist: 'நிபுணரைக் கண்டறி',
      readDiagnosisGuide: 'நோயறிதல் வழிகாட்டியைப் படி',
      exploreEducation: 'கல்வி மையத்தைப் பார்',
      startAiScan: 'AI ஸ்கேன் தொடங்கு',
      symptomsAnd3d: 'அறிகுறிகள் & 3D மாதிரி',
      openScanWorkspace: 'AI ஸ்கேன் பகுதியைத் திற',
      browseDirectory: 'நிபுணர் அடைவைப் பார்',
      nutritionAndExercise: 'ஊட்டச்சத்து & உடற்பயிற்சி வழிகாட்டிகள்',
      goToScan: 'AI ஸ்கேன் பக்கத்திற்குச் செல்',
    },
  },
};
