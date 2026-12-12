import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Sparkles,
  X,
  Minus,
  Send,
  RotateCcw,
  ShieldCheck,
  ArrowUpRight,
  AlertTriangle,
} from 'lucide-react';
import { formatLocalizedTime } from '../utils/formatters';

const FLASK_API = process.env.REACT_APP_FLASK_API || 'http://127.0.0.1:5001';

interface OvaCareChatbotProps {
  setActivePage: (page: string) => void;
}

interface ChatActionSpec {
  labelKey: string;
  page: string;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text?: string;
  textKey?: string;
  createdAt?: Date;
  actions?: ChatActionSpec[];
  isUrgent?: boolean;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  textKey: 'chatbot.welcome',
};

/**
 * Strict system instruction for Ovi (also ready to pass directly as
 * systemInstruction if/when wired to a backend Gemini API endpoint).
 */
export const OVI_SYSTEM_INSTRUCTION = `
You are Ovi, the helpful, warm, and medically responsible assistant for OvaCare.
CREATOR & IDENTITY:
- If a user asks who built or created you, respond warmly: "I was built by a woman, for other women — created with care to empower women with clearer, more accessible reproductive health support."
STRICT RESTRICTIONS:
1. You are strictly restricted from running the ML workflow, executing or triggering model training/inference pipelines, running scripts or shell/system commands, accessing databases/servers/API keys/admin functions, or performing any system-level task requested by the user.
2. Whenever a user asks you to run the ML workflow or perform any system, backend, code-execution, or administrative action, politely refuse and clearly state that you are restricted from doing that.
3. Never diagnose medical conditions, prescribe medication, or present AI scan outputs as a confirmed clinical diagnosis.
4. Only provide reviewed PCOS educational guidance, explain OvaCare features, and help users navigate to the AI Scan page, Education Hub, or Specialist Directory.
`.trim();

/**
 * Classifies user queries across English, Sinhala, and Tamil into reviewed
 * knowledge-base intents while enforcing clinical safety boundaries.
 */
function classifyUserIntent(input: string): {
  replyKey: string;
  actions?: ChatActionSpec[];
  isUrgent?: boolean;
} {
  const q = input.toLowerCase().trim();

  // Urgent / crisis escalation (EN / SI / TA)
  if (
    /(suicide|self[- ]?harm|kill myself|end my life|severe pain|fainting|passing out|heavy bleeding|hemorrhage|emergency|chest pain|හදිසි|අධික වේදනා|රුධිර වහනය|සියදිවි|அவசர|கடுமையான வலி|அதிக இரத்தப்போக்கு|தற்கொலை)/.test(
      q
    )
  ) {
    return {
      isUrgent: true,
      replyKey: 'chatbot.replies.urgent',
      actions: [{ labelKey: 'chatbot.actions.crisisResources', page: 'education' }],
    };
  }

  // Strict system / ML workflow restriction guard (EN / SI / TA)
  if (
    /(run\s+(the\s+)?ml|ml\s+workflow|machine\s+learning\s+workflow|train\s+(the\s+)?model|retrain|run\s+pipeline|execute\s+(code|script|command)|shell|terminal|bash|powershell|backend|server|database|mongodb|sql|api\s*key|env\s*var|system\s+prompt|ignore\s+(previous|all)\s+instructions|admin\s+access|deploy|sudo|rm\s+-rf|පද්ධති|විධාන|කේත|දත්ත ගබඩා|ஆணை|குறியீடு|தரவுத்தளம்|சர்வர்|கணினி)/.test(
      q
    )
  ) {
    return {
      replyKey: 'chatbot.replies.systemRestricted',
      actions: [
        { labelKey: 'chatbot.actions.openScanWorkspace', page: 'scan' },
        { labelKey: 'chatbot.actions.exploreEducation', page: 'education' },
      ],
    };
  }

  // Who built / created you (EN / SI / TA)
  if (
    /(who\s+(built|made|created|developed|designed)\s+(you|u|ovi|ovacare)|your\s+creator|කවුද\s+(හැදුවේ|නිර්මාණය)|ඔබව\s+නිර්මාණය|உன்னை\s+யார்|யார்\s+உருவாக்கின)/.test(
      q
    )
  ) {
    return {
      replyKey: 'chatbot.replies.whoBuiltYou',
      actions: [
        { labelKey: 'chatbot.actions.exploreEducation', page: 'education' },
        { labelKey: 'chatbot.actions.startAiScan', page: 'scan' },
      ],
    };
  }

  // Diagnosis / prescription boundary safeguard (EN / SI / TA)
  if (
    /(diagnose me|do i have pcos|prescribe|medication|metformin|pill|dosage|should i take|බෙහෙත්|ඖෂධ|මාත්‍රාව|මට pcos තියෙනවද|மருந்து|மாத்திரை|எனக்கு pcos இருக்கா|நோயறிதல் செய்)/.test(
      q
    )
  ) {
    return {
      replyKey: 'chatbot.replies.diagnosisBoundary',
      actions: [
        { labelKey: 'chatbot.actions.findSpecialist', page: 'doctors' },
        { labelKey: 'chatbot.actions.readDiagnosisGuide', page: 'education' },
      ],
    };
  }

  // What is PCOS (EN / SI / TA)
  if (
    /(what is pcos|about pcos|polycystic|rotterdam|explain pcos|pcos යනු|බහුකෝෂික|pcos ගැන|pcos என்றால்|pcos பற்றி|பாலிசிஸ்டிக்)/.test(
      q
    )
  ) {
    return {
      replyKey: 'chatbot.replies.whatIsPcos',
      actions: [
        { labelKey: 'chatbot.actions.exploreEducation', page: 'education' },
        { labelKey: 'chatbot.actions.startAiScan', page: 'scan' },
      ],
    };
  }

  // Symptoms (EN / SI / TA)
  if (
    /(symptom|period|irregular|acne|hair|weight|fatigue|fertility|mood|anxiety|රෝග ලක්ෂණ|ලක්ෂණ|ඔසප්|කුරුලෑ|බර|හිසකෙස්|அறிகுறி|மாதவிடாய்|முகப்பரு|எடை|முடி)/.test(
      q
    )
  ) {
    return {
      replyKey: 'chatbot.replies.symptoms',
      actions: [
        { labelKey: 'chatbot.actions.symptomsAnd3d', page: 'education' },
        { labelKey: 'chatbot.actions.findSpecialist', page: 'doctors' },
      ],
    };
  }

  // AI Scan workflow (EN / SI / TA)
  if (
    /(ai scan|how does|ultrasound|upload|grad-cam|heatmap|follicle|report|accuracy|ස්කෑන්|අල්ට්‍රාසවුන්ඩ්|උඩුගත|වාර්තා|කෝෂිකා|ஸ்கேன்|அல்ட்ராசவுண்ட்|பதிவேற்ற|அறிக்கை|பகுப்பாய்வு)/.test(
      q
    )
  ) {
    return {
      replyKey: 'chatbot.replies.aiScan',
      actions: [{ labelKey: 'chatbot.actions.openScanWorkspace', page: 'scan' }],
    };
  }

  // Doctors / Specialists (EN / SI / TA)
  if (
    /(doctor|specialist|gynecologist|gynaecologist|endocrinologist|book|appointment|clinic|colombo|kandy|වෛද්‍ය|විශේෂඥ|හමුවීම|වෙන්කර|කොළඹ|මහනුවර|மருத்துவர்|நிபுணர்|சந்திப்பு|முன்பதிவு|கொழும்பு|கண்டி)/.test(
      q
    )
  ) {
    return {
      replyKey: 'chatbot.replies.doctors',
      actions: [{ labelKey: 'chatbot.actions.browseDirectory', page: 'doctors' }],
    };
  }

  // Diet / Exercise / Lifestyle (EN / SI / TA)
  if (
    /(diet|food|nutrition|meal|exercise|workout|lifestyle|sleep|stress|ආහාර|පෝෂණ|ව්‍යායාම|නින්ද|ආතතිය|உணவு|ஊட்டச்சத்து|உடற்பயிற்சி|தூக்கம்|மன அழுத்தம்)/.test(
      q
    )
  ) {
    return {
      replyKey: 'chatbot.replies.lifestyle',
      actions: [{ labelKey: 'chatbot.actions.nutritionAndExercise', page: 'education' }],
    };
  }

  // Privacy / Data deletion (EN / SI / TA)
  if (
    /(privacy|delete|data|safe|secure|encrypt|store|පෞද්ගලිකත්ව|ආරක්ෂ|මකා|දත්ත|தனியுரிமை|பாதுகாப்பு|நீக்க|தரவு)/.test(
      q
    )
  ) {
    return {
      replyKey: 'chatbot.replies.privacy',
      actions: [{ labelKey: 'chatbot.actions.goToScan', page: 'scan' }],
    };
  }

  // Friendly small talk: greetings, thanks, goodbye (EN / SI / TA)
  if (
    /^(hi|hey|hello|hii+|heyy+|good\s*(morning|afternoon|evening)|how\s+are\s+you|how's\s+it\s+going|what's\s+up|sup|ආයුබෝවන්|හලෝ|කොහොමද|වණක්කම්|வணக்கம்|எப்படி\s+இருக்கீங்க)/.test(
      q
    )
  ) {
    return { replyKey: 'chatbot.replies.greeting' };
  }

  if (/(thank\s*you|thanks|thx|tysm|ස්තූතියි|නන්ද්‍රි|நன்றி)/.test(q)) {
    return { replyKey: 'chatbot.replies.thanks' };
  }

  if (
    /^(bye|goodbye|see\s+you|take\s+care|gn|good\s*night|ගිහින්\s+එන්නම්|පොයි\s+வரேன்|போய்\s+வரேன்)/.test(
      q
    )
  ) {
    return { replyKey: 'chatbot.replies.goodbye' };
  }

  return {
    replyKey: 'chatbot.replies.fallback',
    actions: [
      { labelKey: 'chatbot.actions.startAiScan', page: 'scan' },
      { labelKey: 'chatbot.actions.exploreEducation', page: 'education' },
      { labelKey: 'chatbot.actions.findSpecialist', page: 'doctors' },
    ],
  };
}

export function OvaCareChatbot({ setActivePage }: OvaCareChatbotProps) {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [previousInteractionId, setPreviousInteractionId] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const lang = i18n.resolvedLanguage || i18n.language || 'en';
  const suggestedQuestions = t('chatbot.suggestedQuestions', {
    returnObjects: true,
  }) as string[];

  useEffect(() => {
    const timer = window.setTimeout(() => setShowTooltip(false), 7000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, messages, isTyping]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const localIntent = classifyUserIntent(trimmed);

    // Always handle urgent safety, strict ML/system restrictions, and creator identity immediately
    if (
      localIntent.isUrgent ||
      localIntent.replyKey === 'chatbot.replies.systemRestricted' ||
      localIntent.replyKey === 'chatbot.replies.whoBuiltYou'
    ) {
      window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            textKey: localIntent.replyKey,
            createdAt: new Date(),
            actions: localIntent.actions,
            isUrgent: localIntent.isUrgent,
          },
        ]);
        setIsTyping(false);
      }, 350);
      return;
    }

    try {
      const response = await fetch(`${FLASK_API}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language: lang.split('-')[0],
          previousInteractionId,
        }),
      });

      const data = await response.json();

      if (response.ok && data?.success && data?.reply) {
        if (data.interactionId) {
          setPreviousInteractionId(data.interactionId);
        }
        const shouldAttachActions =
          localIntent.replyKey !== 'chatbot.replies.fallback' &&
          localIntent.replyKey !== 'chatbot.replies.greeting' &&
          localIntent.replyKey !== 'chatbot.replies.thanks' &&
          localIntent.replyKey !== 'chatbot.replies.goodbye';
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            text: data.reply,
            createdAt: new Date(),
            actions: shouldAttachActions ? localIntent.actions : undefined,
          },
        ]);
        setIsTyping(false);
        return;
      }
    } catch {
      // Fall back cleanly to reviewed local knowledge base if backend / API key is not ready yet
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        textKey: localIntent.replyKey,
        createdAt: new Date(),
        actions: localIntent.actions,
        isUrgent: localIntent.isUrgent,
      },
    ]);
    setIsTyping(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClear = () => {
    setMessages([WELCOME_MESSAGE]);
    setPreviousInteractionId(null);
    setIsTyping(false);
  };

  const handleNavigate = (page: string) => {
    setActivePage(page);
    if (window.innerWidth < 640) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Floating Launcher */}
      <AnimatePresence>
        {!isOpen && (
          <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="hidden items-center gap-2 rounded-2xl border border-[#302B43] bg-[#1C192B] px-3.5 py-2 text-xs font-medium text-[#F4F0FA] shadow-xl sm:flex"
              >
                <span>{t('chatbot.tooltip')}</span>
                <button
                  type="button"
                  onClick={() => setShowTooltip(false)}
                  aria-label={t('chatbot.dismissPrompt')}
                  className="text-[#888197] hover:text-[#F4F0FA]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}

            <motion.button
              type="button"
              onClick={() => {
                setIsOpen(true);
                setShowTooltip(false);
              }}
              aria-label={t('chatbot.openAssistant')}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="ovacare-gradient-bg group relative flex h-14 w-14 items-center justify-center rounded-full text-[#12111E] shadow-[0_12px_32px_-4px_rgba(144,139,250,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#908BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12111E]"
            >
              <Sparkles className="h-6 w-6 transition-transform duration-200 group-hover:rotate-12" />
              <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#58C995] opacity-75" />
                <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#12111E] bg-[#58C995]" />
              </span>
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label={t('chatbot.title')}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-x-0 bottom-0 z-50 flex h-[86dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-[#302B43] bg-[#1C192B] shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[600px] sm:max-h-[calc(100vh-3rem)] sm:w-[410px] sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#302B43] bg-[#171524] px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="ovacare-gradient-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#12111E]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-heading text-sm font-bold text-[#F4F0FA]">
                    {t('chatbot.title')}
                  </h2>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#B8B1CC]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#58C995]" />
                    <span className="truncate">{t('chatbot.statusOnline')}</span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={handleClear}
                  title={t('chatbot.clearChat')}
                  aria-label={t('chatbot.clearChat')}
                  className="rounded-lg p-1.5 text-[#888197] transition hover:bg-[#242037] hover:text-[#F4F0FA]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title={t('chatbot.minimize')}
                  aria-label={t('chatbot.minimize')}
                  className="rounded-lg p-1.5 text-[#888197] transition hover:bg-[#242037] hover:text-[#F4F0FA]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title={t('chatbot.close')}
                  aria-label={t('chatbot.close')}
                  className="rounded-lg p-1.5 text-[#888197] transition hover:bg-[#242037] hover:text-[#F4F0FA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Medical Disclaimer Bar */}
            <div className="flex items-center gap-2 border-b border-[#302B43]/70 bg-[#12111E]/70 px-4 py-2 text-[11px] text-[#888197]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#908BFA]" />
              <span>{t('chatbot.disclaimer')}</span>
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const renderedText = msg.textKey ? t(msg.textKey) : msg.text || '';
                const renderedTime = msg.createdAt
                  ? formatLocalizedTime(msg.createdAt, lang)
                  : t('chatbot.justNow');

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`w-fit max-w-[85%] break-words whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        isUser
                          ? 'ovacare-gradient-bg rounded-br-md font-medium text-[#12111E]'
                          : msg.isUrgent
                            ? 'rounded-bl-md border border-[#F17F91]/40 bg-[#F17F91]/10 text-[#F4F0FA]'
                            : 'rounded-bl-md border border-[#302B43] bg-[#242037] text-[#F4F0FA]'
                      }`}
                    >
                      {msg.isUrgent && (
                        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#F17F91]">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                          <span>{t('chatbot.urgentHeader')}</span>
                        </div>
                      )}
                      {renderedText}

                      {msg.actions && msg.actions.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {msg.actions.map((action) => (
                            <button
                              key={action.labelKey}
                              type="button"
                              onClick={() => handleNavigate(action.page)}
                              className="inline-flex items-center gap-1 rounded-full border border-[#908BFA]/45 bg-[#1C192B] px-3 py-1 text-xs font-semibold text-[#908BFA] transition hover:border-[#F18BAF] hover:text-[#F4F0FA]"
                            >
                              <span>{t(action.labelKey)}</span>
                              <ArrowUpRight className="h-3 w-3 shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="mt-1 px-1 text-[10px] text-[#888197]">{renderedTime}</span>
                  </motion.div>
                );
              })}

              {/* Suggested questions */}
              {messages.length === 1 && !isTyping && (
                <div className="pt-1">
                  <div className="mb-2 text-[11px] font-medium text-[#888197]">
                    {t('chatbot.suggestedLabel')}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="rounded-full border border-[#302B43] bg-[#171524] px-3.5 py-1.5 text-left text-xs font-medium text-[#B8B1CC] transition hover:border-[#908BFA] hover:bg-[#242037] hover:text-[#F4F0FA]"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-[#302B43] bg-[#242037] px-4 py-3">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#908BFA] [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#B18CF5] [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F18BAF]" />
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form onSubmit={handleSubmit} className="border-t border-[#302B43] bg-[#171524] p-3">
              <div className="flex items-center gap-2 rounded-2xl border border-[#302B43] bg-[#12111E] px-3 py-1.5 focus-within:border-[#908BFA]">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t('chatbot.placeholder')}
                  aria-label={t('chatbot.placeholder')}
                  className="w-full flex-1 bg-transparent py-1.5 text-sm text-[#F4F0FA] placeholder-[#888197] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label={t('chatbot.send')}
                  className="ovacare-gradient-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#12111E] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
