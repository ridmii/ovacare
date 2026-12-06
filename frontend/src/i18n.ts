import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { deepMerge, cloneTranslation } from './i18n/deepMerge';
import { siOverrides } from './i18n/locales/siOverrides';
import { taOverrides } from './i18n/locales/taOverrides';
import { redesignEn, redesignSi, redesignTa } from './i18n/locales/redesignTranslations';
import { auditTranslations } from './i18n/checkTranslations';

// Define translations inline to avoid import issues
const enTranslation = {
      // Navbar
      navbar: {
        home: 'Home',
        aiScan: 'AI Scan',
        education: 'Education',
        doctors: 'Doctors',
        language: 'Language',
        languageSelect: 'Select Language',
        startScan: 'Start Scan',
        mobileLanguageLabel: 'Language / භාෂාව / மொழி',
      },

      // Footer
      footer: {
        description: 'Advanced AI-powered PCOS detection for better women\'s healthcare outcomes.',
        quickLinks: 'Quick Links',
        contact: 'Contact',
        followUs: 'Follow Us',
        allRightsReserved: 'All rights reserved.',
        privacyPolicy: 'Privacy Policy',
        termsOfService: 'Terms of Service',
        contactEmail: 'info@ovacare.com',
        supportPage: 'Support',
        aboutUs: 'About Us',
        careers: 'Careers',
        whatsappChannel: 'OvaCare on WhatsApp',
        newsletterDescription:
          'Subscribe to our newsletter for the latest health tips and updates.',
        newsletterPlaceholder: 'Enter your email',
        newsletterSubscribe: 'Subscribe to newsletter',
        newsletterSuccess:
          "You're subscribed! Check your inbox for a confirmation email.",
    newsletterAlreadySubscribed: "You're already subscribed to our newsletter.",
        newsletterError: 'Could not subscribe right now. Please try again.',
        newsletterInvalidEmail: 'Please enter a valid email address.',
      },

      // Common buttons and labels
      common: {
        loading: 'Loading...',
        error: 'Something went wrong. Please try again.',
        success: 'Success!',
        close: 'Close',
        save: 'Save',
        cancel: 'Cancel',
        back: 'Back',
        next: 'Next',
        previous: 'Previous',
        learnMore: 'Learn More',
        tryNow: 'Try it now →',
        getStarted: 'Get Started',
        download: 'Download',
        upload: 'Upload',
        search: 'Search',
        filter: 'Filter',
        sort: 'Sort',
      },

      // Auth (Login & Signup)
      auth: {
        login: {
          badge: 'Welcome Back',
          heroTitle: 'Access Your Dashboard',
          features: [
            { title: 'Secure & Private', text: 'Your data is encrypted and protected' },
            { title: 'Expert Doctors', text: 'Connect with verified specialists' },
            { title: 'Fast Results', text: 'Get your analysis in minutes' }
          ],
          title: 'Log In',
          subtitle: 'Sign in to access your account',
          googleButton: 'Continue with Google',
          orEmail: 'Or continue with email',
          emailLabel: 'Email Address',
          emailPlaceholder: 'you@example.com',
          passwordLabel: 'Password',
          forgotPassword: 'Forgot password?',
          passwordPlaceholder: '••••••••',
          rememberMe: 'Remember me',
          submitButton: 'Sign In',
          noAccount: "Don't have an account?",
          signupLink: 'Sign Up',
          errorGoogle: 'Google sign in failed. Please try again.',
          success: 'Successfully logged in!',
        },
        signup: {
          badge: 'Join OvaCare',
          heroTitle: 'Start Your Journey',
          heroSubtitle: 'Create an account to track your reproductive health and get AI-powered insights.',
          features: [
            { title: 'Secure & Private', text: 'Your data is encrypted and protected' },
            { title: 'AI-Powered', text: 'Advanced analysis for accurate insights' },
            { title: 'Fast Results', text: 'Get your analysis in minutes' }
          ],
          title: 'Create Account',
          subtitle: 'Sign up to get started',
          googleButton: 'Sign up with Google',
          orEmail: 'Or sign up with email',
          errorFillFields: 'Please fill in all required fields.',
          errorAgreeTerms: 'You must agree to the Terms of Service.',
          errorGoogle: 'Google sign up failed. Please try again.',
          success: 'Account created successfully!',
          fullNameLabel: 'Full Name',
          fullNamePlaceholder: 'Jane Doe',
          emailLabel: 'Email Address',
          emailPlaceholder: 'you@example.com',
          passwordLabel: 'Password',
          passwordPlaceholder: 'Create a strong password',
          privacyNote: 'By signing up, you acknowledge that your data will be securely processed according to our Privacy Policy.',
          agreeTerms: 'I agree to the Terms of Service and Privacy Policy',
          submitButton: 'Create Account',
          alreadyHaveAccount: 'Already have an account?',
          loginLink: 'Log In',
        }
      },

      // Profile
      profile: {
        tabs: {
          account: 'Account',
          appointments: 'Appointments',
          privacy: 'Privacy',
        },
        account: {
          editProfile: 'Edit Profile',
          fullName: 'Full Name',
          emailAddress: 'Email Address',
          changePassword: 'Change Password',
          currentPassword: 'Current Password',
          newPassword: 'New Password',
          confirmNewPassword: 'Confirm New Password',
          leaveBlank: '(leave blank to keep current)',
          passwordsDontMatch: 'Passwords don\'t match',
          min8Chars: 'Min. 8 characters',
          saving: 'Saving…',
          saveChanges: 'Save Changes',
          googleAccount: 'Google Account',
          emailAccount: 'Email Account',
        },
        appointments: {
          myAppointments: 'My Appointments',
          noAppointmentsYet: 'No appointments yet',
          bookAnAppointment: 'Book an appointment with one of our specialists and it will appear here.',
          findDoctor: 'Find a Doctor',
          doctor: 'Doctor',
          completed: 'Completed',
          confirmed: 'Confirmed',
        },
        privacy: {
          privacySettings: 'Privacy Settings',
          saveUltrasound: 'Save Ultrasound Scan Images',
          controlData: 'Control how your health data is used and stored on OvaCare.',
          allowStorage: 'Allow OvaCare to store your uploaded ultrasound images in our secure database to improve AI accuracy and enable future scan comparisons. You can change this at any time.',
          imagesWillBeSaved: '✓ Images will be saved',
          imagesWillNotBeSaved: '✗ Images will not be saved',
          whatWeAlwaysStore: 'What we always store',
          alwaysStoreName: 'Your name and email address',
          alwaysStoreAppt: 'Appointment booking details',
          alwaysStorePrefs: 'Account preferences (like this setting)',
          whatWeNeverStore: 'What we never store (unless you opt in above)',
          neverStoreScans: 'Ultrasound scan images',
          neverStoreAI: 'AI analysis results',
        },
      },

      // HOME PAGE
      home: {
        // Hero section
        hero: {
          badge: '✨ AI-Powered PCOS Detection',
          badgeRich: '<0>✨ AI-Powered</0> PCOS Detection',
          title: 'Take Control of Your',
          titleHighlight: 'Reproductive Health',
          subtitle: 'Upload your ultrasound scan and get instant AI analysis for PCOS. Get clear insights, personalized recommendations, and connect with specialists.',
          primaryButton: 'Start Free Analysis',
          secondaryButton: 'Learn More',
          demoCardStatus: 'AI Analysis in Progress',
          demoCardProgress: '98.4% Complete',
          demoCardDetected: 'PCOS Detected',
          demoCardConfidence: '98.4% Confidence',
          demoCardFollicles: 'Follicles',
          demoCardOvaryVolume: 'Ovary Volume',
          demoCardSeverity: 'Severity',
          demoCardSeverityValue: 'Moderate',
          accuracy: '98.4% Detection Accuracy',
          trusted: 'Trusted by 12+ Doctors',
        },

        // Stats section
        stats: [
          {
            value: '98.4%',
            label: 'Accuracy Rate',
          },
          {
            value: '1 min',
            label: 'Analysis Time',
          },
          {
            value: '5K+',
            label: 'Scans Analyzed',
          },
          {
            value: '15+',
            label: 'Expert Doctors',
          },
        ],

        // Features section
        features: [
          {
            icon: '🤖',
            title: 'AI-Powered Analysis',
            description: 'Deep learning models analyze ultrasound images for PCOS markers with 98.4% accuracy.',
          },
          {
            icon: '📊',
            title: 'Visual Reports',
            description: 'Interactive reports with follicle visualization and easy-to-understand explanations.',
          },
          {
            icon: '🎓',
            title: 'Educational Hub',
            description: 'Comprehensive guides about PCOS symptoms, treatments, and lifestyle management.',
          },
          {
            icon: '👩‍⚕️',
            title: 'Doctor Network',
            description: 'Connect with verified gynecologists and endocrinologists in your area.',
          },
        ],

        featuresSection: {
          sectionTitle: 'Why Choose OvaCare',
          sectionTitleRich: 'Why Choose <1>OvaCare</1>',
          sectionSubtitle: 'Experience the future of PCOS detection with our advanced platform',
          tryNow: 'Try it now →',
        },

        // Process/How it works section
        processSection: {
          title: 'How It Works',
          titleRich: 'How It <1>Works</1>',
          subtitle: 'Simple steps to get your PCOS analysis',
          steps: [
            {
              number: '01',
              title: 'Upload Scan',
              description: 'Upload your ovarian ultrasound image securely',
              icon: '📤',
            },
            {
              number: '02',
              title: 'AI Analysis',
              description: 'Our AI analyzes follicles and detects PCOS markers',
              icon: '🤖',
            },
            {
              number: '03',
              title: 'Get Results',
              description: 'Receive detailed report with visual explanations',
              icon: '📊',
            },
            {
              number: '04',
              title: 'Take Action',
              description: 'Connect with specialists and get guidance',
              icon: '👩‍⚕️',
            },
          ],
        },

        // CTA section
        ctaSection: {
          title: 'Ready to take control of your health?',
          subtitle: 'Join thousands of women who\'ve discovered their PCOS status early and taken action.',
          primaryButton: 'Start Free Analysis',
          secondaryButton: 'Find Specialists',
        },

        compliance: {
          hipaa: 'HIPAA Compliant',
          fda: 'FDA Registered',
          encryption: '256-bit Encryption',
        },

        // Trust section
        trustSection: {
          title: 'What Our Users Say',
          testimonials: [
            {
              quote: 'Thank you for adding healthcare tips, articles and videos to the website. It has been very helpful. Specially thank you for doing this.',
              author: 'Nathasha Alwis',
            },
            {
              quote: 'The AI analysis was spot-on and the doctor recommendations were perfect.',
              author: 'Supuli Dibera',
            },
            {
              quote: 'The scan report was easy to understand and gave me confidence to seek treatment sooner.',
              author: 'Amaya Weerasingha',
            },
            {
              quote: 'I finally felt heard. OvaCare made a confusing diagnosis feel clear and manageable.',
              author: 'Nayomi Perera',
            },
          ],
        },
      },

      // SCAN PAGE
      scan: {
        pageTitle: 'Scan Analysis',
        pageSubtitle: 'Upload your ovarian ultrasound scan for AI analysis',

        // Upload section
        uploadSection: {
          uploadIcon: '📤',
          uploadTitle: 'Upload Ultrasound Image',
          uploadInstruction: 'Drag & drop or click to upload',
          dragInstruction: 'Drag and drop your image here, or click to browse',
          supportedFormats: 'Supported: JPG, PNG, DICOM',
          previewLabel: 'Image Preview',
          supportedFileTypes: ['JPG', 'PNG', 'DICOM', 'TIFF'],
        },

        analysisOptions: {
          title: 'Analysis Options',
          standard: {
            name: 'Standard Analysis',
            description: 'Follicle detection, PCOS pattern recognition, confidence scoring',
          },
          advanced: {
            name: 'Advanced Analysis',
            badge: 'PRO',
            description: 'Hormone level estimation, cycle prediction, treatment recommendations',
          },
          startAnalysis: 'Start AI Analysis',
          saveForLater: 'Save for Later Analysis',
        },

        analyzeButton: 'Analyze Scan',
        analyzingButton: 'Analyzing...',

        // Results section
        resultsSection: {
          title: 'Analysis Results',
          analysisComplete: 'Analysis Complete',
          analysisCompleteSubtitle: 'Here are your AI-powered scan results',
          diagnosisLabel: 'Diagnosis',
          confidenceLabel: 'Confidence',
          follicleCountLabel: 'Follicle Count',
          follicleCountNormal: 'Normal: 12',
          severityLabel: 'Severity',
          recommendationsTitle: 'Recommendations',
          saveReportButton: 'Save Report',
          findDoctorsButton: 'Find Doctors',
          findSpecialist: 'Find a Specialist',
          learnAboutPcos: 'Learn About PCOS',
          uploadNewScan: 'Upload New Scan',
          originalScan: 'Original scan',
          gradCamOverlay: 'Grad-CAM overlay',
          gradCamUnavailable: 'Grad-CAM visualization is unavailable for this analysis.',
          viewExplanation: 'View Explanation',
        },

        // Analyzing steps
        analyzingSteps: [
          'Detecting follicle patterns...',
          'Counting ovarian follicles...',
          'Measuring ovarian volume...',
          'Analyzing PCOS markers...',
          'Generating confidence scores...',
        ],
        analyzingSubtitle: 'Your ultrasound is being processed by our advanced neural network. This usually takes 30-60 seconds.',

        // Technical details section
        technicalDetails: {
          title: 'AI Analysis',
          follicleSize: 'Follicle Size:',
          ovarianVolume: 'Ovarian Volume:',
        },

        // Next steps section
        nextSteps: {
          title: 'Next Steps',
        },

        // Report actions section
        reportActions: {
          title: 'Report Actions',
          emailReport: '📧 Email Report to Doctor',
          downloadPdf: '📄 Download PDF Report',
        },

        // Info Cards
        infoCards: [
          {
            icon: 'checkCircle',
            title: 'HIPAA Compliant',
            description: 'Your medical data is encrypted and secure',
          },
          {
            icon: 'brain',
            title: '98.4% Accuracy',
            description: 'Validated against 50,000+ clinical cases',
          },
          {
            icon: 'activity',
            title: 'Instant Results',
            description: 'Get your analysis in under 60 seconds',
          },
        ],

        // Info section
        infoSection: {
          title: 'How It Works',
          steps: [
            {
              number: 1,
              title: 'Upload Scan',
              description: 'Upload your ovarian ultrasound image',
            },
            {
              number: 2,
              title: 'AI Analysis',
              description: 'Our models detect follicles and PCOS markers',
            },
            {
              number: 3,
              title: 'Get Results',
              description: 'Receive detailed report with visual explanations',
            },
            {
              number: 4,
              title: 'Take Action',
              description: 'Connect with specialists and get guidance',
            },
          ],
        },
      },

      // EDUCATION PAGE
      education: {
        pageTitle: 'PCOS Education Hub',
        pageSubtitle: 'Comprehensive resources to understand and manage PCOS. Expert-curated content to empower your health journey.',

        // Tab labels
        tabs: [
          { id: 'overview', label: 'PCOS Overview', icon: 'BookOpen' },
          { id: 'nutrition', label: 'Nutrition', icon: 'Apple' },
          { id: 'exercise', label: 'Exercise', icon: 'Dumbbell' },
          { id: 'mental', label: 'Mental Health', icon: 'Heart' },
          { id: 'research', label: 'Blogs & Researches', icon: 'Brain' },
        ],

        // Overview tab
        overview: {
          understandingPcos: 'Understanding PCOS',
          introText: 'Polycystic Ovary Syndrome (PCOS) is a hormonal disorder affecting 1 in 10 women of reproductive age. Despite its name, PCOS isn\'t just about cysts on the ovaries – it\'s a complex metabolic and hormonal condition.',
          keyStatistics: 'Key Statistics:',
          stats: [
            'Affects 6-12% of women worldwide',
            'Most common endocrine disorder in women',
            'Leading cause of female infertility',
            'Often undiagnosed or misdiagnosed',
          ],
          commonSymptoms: 'Common Symptoms:',
          symptoms: [
            'Irregular or missed periods',
            'Excess hair growth (hirsutism)',
            'Weight gain or difficulty losing weight',
            'Acne and oily skin',
            'Hair thinning or male-pattern baldness',
            'Insulin resistance',
            'Mood changes and depression',
            'Sleep apnea',
          ],
          diagnosisCriteria: 'Diagnosis Criteria (Rotterdam Criteria)',
          diagnosisCriteriaItems: [
            {
              title: 'Ovulatory Dysfunction',
              description: 'Irregular or absent ovulation, often resulting in irregular periods',
            },
            {
              title: 'Clinical/Biochemical Signs',
              description: 'Elevated androgen levels or visible signs like excess hair growth',
            },
            {
              title: 'Polycystic Ovaries',
              description: '12+ follicles on ultrasound or increased ovarian volume',
            },
          ],
          diagnosisNote: 'Note: At least 2 out of 3 criteria must be met for PCOS diagnosis, and other conditions must be ruled out.',
          educationalVideos: 'Educational Videos',
        },

        // Nutrition tab
        nutrition: {
          dietPlans: 'PCOS-Friendly Diet Plans',
          diets: [
            {
              name: 'Anti-Inflammatory Sri Lankan Diet',
              description: 'Traditional foods that reduce inflammation',
              keyFoods: ['Turmeric (Kaha)', 'Gotukola', 'Fish curry', 'Coconut oil'],
            },
            {
              name: 'Low Glycemic Local Foods',
              description: 'Sri Lankan foods for stable blood sugar',
              keyFoods: ['Red rice', 'Mung beans (Mu)', 'Kohila', 'Jackfruit'],
            },
            {
              name: 'Traditional Ayurvedic',
              description: 'Time-tested remedies for hormonal balance',
              keyFoods: ['Fenugreek (Uluhaal)', 'Cinnamon (Kurundu)', 'Bitter gourd', 'Moringa (Murunga)'],
            },
          ],
          keyFoods: 'KEY FOODS:',
          mealPlan: '7-Day Meal Plan',
          mealPlanDays: [
            { day: 'Monday', meal: 'Red rice with fish curry and gotukola sambol' },
            { day: 'Tuesday', meal: 'Dhal curry with brown bread and pol sambol' },
            { day: 'Wednesday', meal: 'Kohila curry with red rice and tempered vegetables' },
            { day: 'Thursday', meal: 'Mung bean curry with string hoppers' },
            { day: 'Friday', meal: 'Spiced fish with steamed jackfruit curry' },
            { day: 'Saturday', meal: 'Bitter gourd curry with red rice and chicken' },
            { day: 'Sunday', meal: 'Mixed vegetable curry with coconut roti' },
          ],
          videoTitle: "PCOS: What Every Woman Needs to Know | Doctor's 11-Minute Guide",
          downloadFullPlan: 'Download Full Plan',
          foodsToAvoid: [
            { category: 'White Rice & Refined Carbs', examples: 'White rice, white bread, wade, kokis' },
            { category: 'Sugary Sri Lankan Treats', examples: 'Konda kevum, aluwa, sugary drinks' },
            { category: 'Processed Foods', examples: 'Packet noodles, biscuits, fried snacks' },
            { category: 'Excessive Coconut Products', examples: 'Too much coconut milk, kiribath daily' },
            { category: 'High Sugar Fruits', examples: 'Overripe bananas, dates, grapes' },
          ],
          foodsToAvoidTitle: 'Foods to Avoid',
          foodsToAvoidList: [
            { category: 'White Rice & Refined Carbs', examples: 'White rice, white bread, wade, kokis' },
            { category: 'Sugary Sri Lankan Treats', examples: 'Konda kevum, aluwa, sugary drinks' },
            { category: 'Processed Foods', examples: 'Packet noodles, biscuits, fried snacks' },
            { category: 'Excessive Coconut Products', examples: 'Too much coconut milk, kiribath daily' },
            { category: 'High Sugar Fruits', examples: 'Overripe bananas, dates, grapes' },
          ],
          supplementsTitle: 'Evidence-Based Supplements',
          supplements: [
            { name: 'Fenugreek (Uluhaal)', benefit: 'Traditional PCOS remedy', dosage: '500mg twice daily' },
            { name: 'Cinnamon (Kurundu)', benefit: 'Blood sugar control', dosage: '1-3g daily' },
            { name: 'Turmeric (Kaha)', benefit: 'Anti-inflammatory', dosage: '500-1000mg daily' },
            { name: 'Moringa (Murunga)', benefit: 'Nutrient dense superfood', dosage: '1-2g daily' },
          ],
          supplementsList: [
            { name: 'Fenugreek (Uluhaal)', benefit: 'Traditional PCOS remedy', dosage: '500mg twice daily' },
            { name: 'Cinnamon (Kurundu)', benefit: 'Blood sugar control', dosage: '1-3g daily' },
            { name: 'Turmeric (Kaha)', benefit: 'Anti-inflammatory', dosage: '500-1000mg daily' },
            { name: 'Moringa (Murunga)', benefit: 'Nutrient dense superfood', dosage: '1-2g daily' },
          ],
          supplementsDisclaimer: 'Disclaimer: Always consult with your healthcare provider before starting any supplement regimen. Traditional remedies listed are common in Sri Lankan Ayurvedic practice but should be used under medical supervision.',
        },

        // Exercise tab
        exercise: {
          exerciseGuidelines: 'PCOS Exercise Guidelines',
          guidelines: 'PCOS Exercise Guidelines',
          whyExerciseMatters: 'Why Exercise Matters for PCOS',
          benefits: [
            'Improves insulin sensitivity by up to 25%',
            'Helps regulate menstrual cycles',
            'Reduces inflammation markers',
            'Supports healthy weight management',
            'Improves mood and reduces depression',
            'Enhances fertility outcomes',
          ],
          weeklyGoal: 'Weekly Exercise Goal',
          weeklyGoals: 'Weekly Exercise Goals',
          weeklyGoalMinutes: '150 minutes',
          weeklyGoalDescription: 'Moderate-intensity aerobic activity per week, plus 2 days of strength training',
          goals: [
            { type: 'Cardio', range: '75-150 min/week' },
            { type: 'Strength', range: '2-3 sessions/week' },
            { type: 'HIIT', range: '1-2 sessions/week' },
          ],
          exerciseBreakdown: [
            { type: 'Cardio', range: '75-150 min/week' },
            { type: 'Strength', range: '2-3 sessions/week' },
            { type: 'HIIT', range: '1-2 sessions/week' },
          ],
          exerciseTypes: [
            {
              type: 'Strength Training',
              icon: '💪',
              benefits: ['Builds muscle mass', 'Improves metabolism', 'Insulin sensitivity'],
              examples: ['Weightlifting', 'Resistance bands', 'Bodyweight exercises'],
              frequency: '2-3x/week',
            },
            {
              type: 'Cardio Exercise',
              icon: '🏃‍♀️',
              benefits: ['Heart health', 'Weight management', 'Mood improvement'],
              examples: ['Brisk walking', 'Swimming', 'Cycling'],
              frequency: '150 min/week',
            },
            {
              type: 'HIIT Training',
              icon: '⚡',
              benefits: ['Time efficient', 'Metabolic boost', 'Hormone balance'],
              examples: ['Interval running', 'Circuit training', 'Tabata'],
              frequency: '1-2x/week',
            },
          ],
          benefitsLabel: 'BENEFITS:',
          examplesLabel: 'EXAMPLES:',
          cardioLabel: 'Cardio:',
          strengthLabel: 'Strength:',
          hiitLabel: 'HIIT:',
          fourWeekProgram: '4-Week Beginner Program',
          foodsToAvoidTitle: 'Foods to Avoid',
          foodsToAvoid: [
            { category: 'White Rice & Refined Carbs', examples: 'White rice, white bread, wade, kokis' },
            { category: 'Sugary Sri Lankan Treats', examples: 'Konda kevum, aluwa, sugary drinks' },
            { category: 'Processed Foods', examples: 'Packet noodles, biscuits, fried snacks' },
            { category: 'Excessive Coconut Products', examples: 'Too much coconut milk, kiribath daily' },
            { category: 'High Sugar Fruits', examples: 'Overripe bananas, dates, grapes' },
          ],
          supplementsTitle: 'Evidence-Based Supplements',
          supplementsDisclaimer: 'Disclaimer: Always consult with your healthcare provider before starting any supplement regimen. Traditional remedies listed are common in Sri Lankan Ayurvedic practice but should be used under medical supervision.',
          supplements: [
            { name: 'Fenugreek (Uluhaal)', benefit: 'Traditional PCOS remedy', dosage: '500mg twice daily' },
            { name: 'Cinnamon (Kurundu)', benefit: 'Blood sugar control', dosage: '1-3g daily' },
            { name: 'Turmeric (Kaha)', benefit: 'Anti-inflammatory', dosage: '500-1000mg daily' },
            { name: 'Moringa (Murunga)', benefit: 'Nutrient dense superfood', dosage: '1-2g daily' },
          ],
          videoTitle: "PCOS: What Every Woman Needs to Know | Doctor's 11-Minute Guide",
          downloadFullPlan: 'Download Full Plan',
          programWeeks: [
            { week: 'Week 1', cardio: '15 min', strength: '2x/week', hiit: 'Optional' },
            { week: 'Week 2', cardio: '20 min', strength: '2x/week', hiit: 'Optional' },
            { week: 'Week 3', cardio: '25 min', strength: '2x/week', hiit: '1x/week' },
            { week: 'Week 4', cardio: '30 min', strength: '2x/week', hiit: '1x/week' },
          ],
          downloadProgram: 'Download Program',
          addToCalendar: 'Add to Calendar',
        },

        // Mental Health tab
        mental: {
          mentalHealthTitle: 'PCOS and Mental Health',
          understandingConnection: 'Understanding the Connection',
          connectionText: 'Women with PCOS are 3x more likely to experience depression and anxiety. The hormonal imbalances, physical symptoms, and fertility concerns can significantly impact mental well-being.',
          mentalHealthChallenges: 'Common Mental Health Challenges:',
          challenges: [
            'Depression (rates 4-7x higher)',
            'Anxiety disorders',
            'Body image issues',
            'Low self-esteem',
            'Eating disorders',
            'Relationship stress',
          ],
          copingStrategies: 'Coping Strategies',
          strategies: [
            { strategy: 'Mindfulness & Meditation', description: 'Reduce stress and improve mood' },
            { strategy: 'Support Groups', description: 'Connect with others who understand' },
            { strategy: 'Therapy', description: 'CBT and counseling for emotional support' },
            { strategy: 'Stress Management', description: 'Techniques to lower cortisol levels' },
            { strategy: 'Sleep Hygiene', description: 'Quality sleep for hormone regulation' },
          ],
          crisisResources: 'Crisis Resources',
          crisisTextLine: 'Crisis Text Line',
          crisisTextLineValue: 'Text HOME or HOLA to 741741',
          suicidePrevention: 'National Suicide Prevention Lifeline',
          suicidePreventionValue: '988 or 1333',
          pcosChallenge: 'PCOS Challenge Support',
          pcosChallengeText: "Connect with Sri Lanka's PCOS community for peer support, educational resources, and shared experiences.",
          pcosChallengeLink: 'Combat PCOS - Sri Lanka',
          fpaTitle: 'Family Planning Association (FPA) of Sri Lanka',
          fpaText: 'FPA offers comprehensive reproductive health services, counseling, and personalized care for PCOS and fertility. You can reach them directly for concerns or to schedule a consultation.',
          recommendedApps: 'Recommended Apps & Tools',
          apps: [
            { name: 'Headspace', purpose: 'Meditation' },
            { name: 'Calm', purpose: 'Mental Health' },
            { name: 'BetterHelp', purpose: 'Online Therapy' },
            { name: 'Mood Meter', purpose: 'Emotion Tracking' },
          ],
          videosTitle: 'Mental Health Videos',
          videos: [
            { title: 'PCOS & Mental Health' },
            { title: 'Managing PCOS & Emotional Wellbeing' }
          ]
        },

        // Research tab
        research: {
          latestResearch: 'Latest PCOS Research',
          subtitle: 'Stay updated with cutting-edge scientific discoveries',
          researchAreas: [
            {
              title: 'Genetic Factors',
              description: 'New genetic markers linked to PCOS susceptibility',
            },
            {
              title: 'Gut Health',
              description: 'How microbiome affects PCOS development and severity',
            },
            {
              title: 'Inflammation',
              description: 'Role of chronic inflammation in PCOS pathogenesis',
            },
            {
              title: 'New Treatments',
              description: 'Emerging therapies and clinical trial updates',
            },
          ],
          blogsTitle: 'PCOS Blogs',
          blogsSubtitle: 'Explore PCOS blogs, nutrition guides, and real success stories from people who have managed their condition. Click any article to read the full details.',
          successStoriesTitle: 'Success Stories',
          readFullArticle: 'Read full article',
          readFullStory: 'Read full story',
          blogTag: 'Blog',
          successStoryTag: 'Success Story',
          blogs: [
            {
              title: 'PCOS and Insomnia',
              excerpt: 'Understand the link between PCOS and sleep problems, plus tips for better rest.',
              source: 'Claire Pettitt',
            },
            {
              title: 'PCOS and IBS',
              excerpt: 'How digestive health connects to PCOS and what you can do to manage symptoms.',
              source: 'Claire Pettitt',
            },
            {
              title: '15 PCOS-Friendly Vegetarian Recipes',
              excerpt: 'Nutritious vegetarian meal ideas designed to support hormonal balance.',
              source: 'Claire Pettitt',
            },
            {
              title: 'PCOS-Friendly Soups',
              excerpt: 'Warm, nourishing soup recipes that fit a PCOS-friendly eating plan.',
              source: 'Claire Pettitt',
            },
          ],
          successStories: [
            {
              title: 'Olympic Athlete Beat PCOS',
              excerpt: 'How an Olympic athlete managed PCOS and continued performing at the highest level.',
              source: 'PCOS Nutrition',
            },
            {
              title: 'My PCOS Success Story',
              excerpt: 'A personal journey of overcoming PCOS through lifestyle changes and persistence.',
              source: 'The Smooco',
            },
          ]
        },

        // CTA section
        cta: {
          title: 'Ready to Take Control of Your PCOS?',
          subtitle: 'Knowledge is power. Use our AI-powered diagnostic tool to get personalized insights about your condition.',
          startScan: 'Start AI Scan',
          findSpecialist: 'Find a Specialist',
        },
      },

      // DOCTORS PAGE
      doctors: {
        pageTitle: 'Find PCOS Specialists',
        pageSubtitle: 'Connect with certified gynecologists and women\'s health experts',
        searchPlaceholder: 'Search by name, location, or specialty...',
        filterButton: 'Filter',
        sortButton: 'Sort',

        // Filter options
        filters: {
          specialty: 'Specialty',
          location: 'Location',
          availability: 'Availability',
          ratings: 'Ratings',
          language: 'Language',
          insurance: 'Insurance',
          allCities: 'All Cities',
        },

        // Doctor card fields
        doctorCard: {
          verified: 'Verified',
          yearsExperience: 'years experience',
          patientsReviews: 'patient reviews',
          availableToday: 'Available Today',
          nextAvailable: 'Next Available',
          consultationFee: 'Consultation Fee',
          acceptsInsurance: 'Accepts Insurance',
          telemedicine: 'Video Consultation',
          bookConsultation: 'Book Consultation',
          viewProfile: 'View Profile',
        },

        // Doctor profile
        profile: {
          aboutDoctor: 'About',
          credentials: 'Credentials',
          languages: 'Languages',
          officeHours: 'Office Hours',
          specializations: 'Specializations',
          experience: 'Years Experience',
          patients: 'Patients Treated',
          rating: 'Rating',
          location: 'Location',
          specialization: 'Specialization',
          languagesSpoken: 'Languages Spoken',
          initialConsultation: 'Initial consultation (60 mins)',
        },

        // Booking
        booking: {
          selectConsultationType: 'Select Consultation Type',
          videoConsultation: 'Video Consultation',
          inPersonAppointment: 'In-Person Appointment',
          selectTime: 'Select Preferred Time',
          bookNow: 'Book Now',
          congratulations: 'Congratulations!',
          bookingConfirmed: 'Your appointment has been confirmed',
        },

        // Empty states
        noResultsFound: 'No doctors found matching your criteria',
        tryAdjustingFilters: 'Try adjusting your search or filters',

        list: {
          searchByNameOrSpecialty: 'Search by name or specialty...',
          locationPlaceholder: 'City, State or ZIP',
          searchButton: 'Search',
          specialistsFound: '{{count}} Specialists Found',
          moreFilters: 'More Filters',
          clearFilters: 'Clear filters',
          verified: 'Verified',
          availableToday: 'Available Today',
        },

        specialties: {
          all: 'All Specialists',
          gynecology: 'Gynecology',
          endocrinology: 'Endocrinology',
          fertility: 'Fertility',
        },

        cta: {
          title: "Can't Find the Right Doctor?",
          subtitle:
            "We're constantly adding new specialists to our network. Suggest a doctor you trust or apply to join as a provider.",
        },

        forms: {
          specialistMatch: {
            title: 'Request Specialist Match',
            subtitle:
              'Know a great gynaecologist we should list? Tell us about them and we will review your suggestion.',
            yourName: 'Your Name',
            yourEmail: 'Your Email',
            doctorName: 'Doctor Name',
            specialty: 'Specialty',
            location: 'City / Location',
            details: 'Why do you recommend this doctor?',
            detailsPlaceholder: 'e.g. Specialises in PCOS, friendly bedside manner, good scanning...',
            submit: 'Submit Suggestion',
            success: 'Thank you! Your specialist suggestion has been received.',
            error: 'Could not submit your suggestion. Please try again.',
          },
          providerNetwork: {
            title: 'Join Our Provider Network',
            subtitle: 'We would love to have you join OvaCare as a doctor. Tell us a little about yourself.',
            name: 'Your Name',
            specialty: 'Specialty',
            description: 'About You',
            descriptionPlaceholder: 'Brief background, qualifications, and areas of focus...',
            email: 'Email (optional)',
            phone: 'Phone (optional)',
            submit: 'Submit Application',
            success: 'Thank you for applying! Our team will review your application and get in touch.',
            error: 'Could not submit your application. Please try again.',
          },
        },
      },

      // BOOKING
      booking: {
        title: 'Book Your Consultation',
        subtitle: 'Select a date and time, then confirm your appointment details.',
        doctorInfo: 'Doctor Information',
        selectDate: 'Select Date',
        selectTime: 'Select Time',
        patientName: 'Full Name',
        patientEmail: 'Email Address',
        patientPhone: 'Phone Number',
        reasonLabel: 'Reason for Visit',
        reasonPlaceholder: 'Describe your symptoms or reason for consultation...',
        confirmButton: 'Confirm Booking',
        bookingConfirmed: 'Booking Confirmed!',
        confirmationMessage: 'Your appointment has been successfully booked. Please save your booking ID for reference.',
        confirmationEmailSent: 'A confirmation email has been sent to {{email}}.',
        confirmationEmailPending: 'Your booking is confirmed. A confirmation email will be sent to {{email}} shortly.',
        paymentNote: 'Payment will be collected at the clinic. Please arrive 10 minutes early.',
        bookingId: 'Booking ID',
        errorSlotTaken: 'This time slot has already been booked. Please choose another slot.',
        errorGeneric: 'Something went wrong. Please try again.',
      },
};

const mergedEn = deepMerge(
  cloneTranslation(enTranslation) as Record<string, any>,
  redesignEn as Record<string, any>
);
const mergedSi = deepMerge(
  deepMerge(cloneTranslation(mergedEn) as Record<string, any>, siOverrides as Record<string, any>),
  redesignSi as Record<string, any>
);
const mergedTa = deepMerge(
  deepMerge(cloneTranslation(mergedEn) as Record<string, any>, taOverrides as Record<string, any>),
  redesignTa as Record<string, any>
);

// Development completeness audit against canonical English keys
auditTranslations(mergedEn as Record<string, unknown>, {
  si: deepMerge(cloneTranslation(siOverrides) as Record<string, any>, redesignSi as Record<string, any>) as Record<string, unknown>,
  ta: deepMerge(cloneTranslation(taOverrides) as Record<string, any>, redesignTa as Record<string, any>) as Record<string, unknown>,
});

const resources = {
  en: { translation: mergedEn },
  si: { translation: mergedSi },
  ta: { translation: mergedTa },
};

function applyDocumentLocale(lng: string) {
  const code = (lng || 'en').split('-')[0];
  const validCode = ['en', 'si', 'ta'].includes(code) ? code : 'en';
  document.documentElement.lang = validCode;
  document.documentElement.dir = 'ltr';
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'si', 'ta'],
    load: 'languageOnly',
    nonExplicitSupportedLngs: true,
    debug: false,

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
      bindI18n: 'languageChanged loaded',
      bindI18nStore: 'added removed',
    },

    detection: {
      order: ['localStorage', 'sessionStorage', 'navigator', 'htmlTag'],
      lookupLocalStorage: 'ovacare-language',
      lookupSessionStorage: 'ovacare-language',
      caches: ['localStorage', 'sessionStorage'],
    },

    resources
  });

// Sync document lang & dir immediately on init and restore persisted language
const savedLanguage = localStorage.getItem('ovacare-language')?.split('-')[0];
if (savedLanguage && ['en', 'si', 'ta'].includes(savedLanguage)) {
  if (i18n.language !== savedLanguage) {
    i18n.changeLanguage(savedLanguage);
  }
  applyDocumentLocale(savedLanguage);
} else {
  applyDocumentLocale(i18n.resolvedLanguage || i18n.language || 'en');
}

// Persist language changes to localStorage and sync html[lang] + dir
i18n.on('languageChanged', (lng) => {
  const code = (lng || 'en').split('-')[0];
  if (['en', 'si', 'ta'].includes(code)) {
    localStorage.setItem('ovacare-language', code);
  }
  applyDocumentLocale(code);
});

export default i18n;