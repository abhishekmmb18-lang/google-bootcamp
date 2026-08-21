import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Star, 
  Heart, 
  Send, 
  Lightbulb, 
  HelpCircle,
  Zap,
  Tag
} from 'lucide-react';
import { ReviewItem, OverallRatingType } from '../types';
import { OVERALL_OPTIONS, TOPICS_LIST, getLearningTier } from '../data/mockReviews';
import { sound } from '../utils/sound';
import AIRobotMascot from './AIRobotMascot';

interface ReviewWizardProps {
  attendanceHonesty: 'yes_obviously' | 'physically_only';
  onSubmitReview: (review: Omit<ReviewItem, 'id' | 'timestamp' | 'raffleCode'>) => void;
}

export default function ReviewWizard({ attendanceHonesty, onSubmitReview }: ReviewWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 7;

  // Form State
  const [overallRating, setOverallRating] = useState<OverallRatingType>(5);
  const [contentRating, setContentRating] = useState<number>(5);
  const [speakerRating, setSpeakerRating] = useState<number>(5);
  const [speakerAspects, setSpeakerAspects] = useState<{
    energy: number;
    clarity: number;
    qna: number;
  }>({ energy: 5, clarity: 5, qna: 5 });
  const [favoriteTopics, setFavoriteTopics] = useState<string[]>(['AI Tools', 'Prompt Engineering']);
  const [learningPercentage, setLearningPercentage] = useState<number>(85);
  const [improvementFeedback, setImprovementFeedback] = useState<string>('');
  const [recommendation, setRecommendation] = useState<'yes' | 'maybe' | 'no'>('yes');
  const [attendeeName, setAttendeeName] = useState<string>('');
  const [attendeeEmail, setAttendeeEmail] = useState<string>('');
  const [attendeeRole, setAttendeeRole] = useState<string>('Student Builder');

  // Interactive quick feedback suggestions for Step 6
  const quickRoastSuggestions = [
    "More hands-on coding time 💻",
    "Double the pizza & stickers 🍕",
    "Longer Q&A session with speaker 🎙️",
    "Add more advanced Agent workflows 🧠",
    "AC in main hall was too cold 🥶",
    "Create a community Discord server 💬"
  ];

  const handleSelectOverall = (rating: OverallRatingType) => {
    sound.playSelect();
    setOverallRating(rating);
  };

  const toggleFavoriteTopic = (topicId: string) => {
    sound.playPop();
    if (favoriteTopics.includes(topicId)) {
      if (favoriteTopics.length > 1) {
        setFavoriteTopics(favoriteTopics.filter(t => t !== topicId));
      }
    } else {
      setFavoriteTopics([...favoriteTopics, topicId]);
    }
  };

  const handleNextStep = () => {
    sound.playSelect();
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    sound.playSelect();
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sound.playSuccess();

    // Determine sentiment tag
    let sentiment: 'positive' | 'neutral' | 'spicy' = 'positive';
    if (overallRating <= 2 || recommendation === 'no') {
      sentiment = 'spicy';
    } else if (overallRating === 3 || recommendation === 'maybe') {
      sentiment = 'neutral';
    }

    onSubmitReview({
      name: attendeeName.trim() || 'Anonymous AI Enthusiast',
      email: attendeeEmail.trim() || undefined,
      role: attendeeRole || 'Attendee',
      attendanceHonesty,
      overallRating,
      contentRating,
      speakerRating,
      favoriteTopics,
      learningPercentage,
      improvementFeedback: improvementFeedback.trim() || 'No specific improvements noted — keep rocking!',
      recommendation,
      sentiment
    });
  };

  const learningTier = getLearningTier(learningPercentage);

  // Determine mascot mood based on current step & selection
  const getMascotMoodForStep = () => {
    if (currentStep === 1) {
      if (overallRating === 5) return 'fire';
      if (overallRating === 4) return 'happy';
      if (overallRating === 3) return 'wink';
      return 'shocked';
    }
    if (currentStep === 5) {
      return (learningTier.mood as 'skeptical' | 'curious' | 'cool' | 'excited' | 'genius') || 'happy';
    }
    if (currentStep === 7) {
      if (recommendation === 'yes') return 'genius';
      if (recommendation === 'maybe') return 'skeptical';
      return 'shocked';
    }
    return 'happy';
  };

  const getMascotMessageForStep = () => {
    switch (currentStep) {
      case 1:
        return overallRating === 5 ? "Bootcamp 2.0 hype is real! 🔥" : "We appreciate true honesty! ✨";
      case 2:
        return "Did the knowledge graphs expand? 📈";
      case 3:
        return "Rate the presenter without mercy 🎙️";
      case 4:
        return `Selected ${favoriteTopics.length} top highlights! 💡`;
      case 5:
        return learningTier.text;
      case 6:
        return "Constructive roasts fuel our neural nets 🌶️";
      case 7:
        return "Almost done! Enter your details for goodies & certificate 🎁";
      default:
        return "Keep going, great feedback!";
    }
  };

  return (
    <div id="review-section" className="w-full max-w-4xl mx-auto py-8 px-4 sm:px-6">
      
      {/* Review Section Container - Artistic Flair */}
      <div className="relative bg-white/60 backdrop-blur-xl border border-white/80 rounded-[40px] shadow-2xl shadow-blue-900/5 overflow-hidden">
        
        {/* Top Progress & Step Bar */}
        <div className="bg-white/40 border-b border-white/60 px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="px-4 py-1.5 bg-blue-50 text-[#4285F4] rounded-full text-xs font-bold uppercase tracking-wider font-mono">
                STEP {currentStep} / {totalSteps}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-700 hidden sm:inline">
                {currentStep === 1 && 'Overall Impression'}
                {currentStep === 2 && 'Content & Utility'}
                {currentStep === 3 && 'Speaker & Delivery'}
                {currentStep === 4 && 'Favorite Highlights'}
                {currentStep === 5 && 'AI Knowledge Growth'}
                {currentStep === 6 && 'Roast & Improvements'}
                {currentStep === 7 && 'Recommendation & Swag'}
              </span>
            </div>

            {/* Quick Step Indicators */}
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalSteps }).map((_, idx) => {
                const stepNum = idx + 1;
                const isCompleted = stepNum < currentStep;
                const isCurrent = stepNum === currentStep;

                return (
                  <button
                    key={stepNum}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setCurrentStep(stepNum);
                    }}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full text-xs font-bold transition-all flex items-center justify-center ${
                      isCurrent
                        ? 'bg-[#4285F4] text-white shadow-md ring-2 ring-blue-400/30'
                        : isCompleted
                        ? 'bg-[#34A853]/15 text-[#1E4D2B] hover:bg-[#34A853]/25'
                        : 'bg-slate-200/70 text-slate-500 hover:bg-slate-300/70'
                    }`}
                    aria-label={`Jump to step ${stepNum}`}
                  >
                    {isCompleted ? <Check className="w-3.5 h-3.5" /> : stepNum}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Smooth Animated Progress Bar in Google Colors */}
          <div className="w-full bg-slate-200/80 h-2 rounded-full overflow-hidden mt-3.5">
            <motion.div
              className="h-full bg-gradient-to-r from-[#4285F4] via-[#FBBC05] via-[#EA4335] to-[#34A853] rounded-full"
              initial={{ width: '14%' }}
              animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Wizard Form Body with 2-Column Responsive Layout */}
        <div className="p-6 sm:p-8 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Side: Step Content */}
            <div className="lg:col-span-8 space-y-6">
              <AnimatePresence mode="wait">
                
                {/* STEP 1: OVERALL RATING */}
                {currentStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-blue-600 text-xs font-bold uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Step 1: The Big Picture</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
                        Overall, how was the Bootcamp?
                      </h2>
                      <p className="text-sm text-slate-500">
                        Select the emoji card that captures your true emotional state:
                      </p>
                    </div>

                    {/* Emoji Rating Cards */}
                    <div className="space-y-3 pt-2">
                      {OVERALL_OPTIONS.map((opt) => {
                        const isSelected = overallRating === opt.rating;
                        return (
                          <motion.button
                            key={opt.rating}
                            type="button"
                            onClick={() => handleSelectOverall(opt.rating as OverallRatingType)}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            id={`overall-rating-${opt.rating}`}
                            className={`w-full p-5 rounded-2xl border-2 text-left transition-all flex items-center justify-between cursor-pointer ${
                              isSelected
                                ? 'border-[#4285F4] bg-blue-50/50 shadow-md ring-2 ring-blue-400/20'
                                : 'border-slate-100 bg-white hover:border-[#4285F4] hover:shadow-lg'
                            }`}
                          >
                            <div className="flex items-center gap-5">
                              <span className="text-3xl sm:text-4xl filter drop-shadow-xs">{opt.emoji}</span>
                              <div>
                                <div className="font-display font-bold text-base sm:text-lg text-slate-900">
                                  {opt.label}
                                </div>
                                <div className="text-xs sm:text-sm text-slate-500">
                                  {opt.sub}
                                </div>
                              </div>
                            </div>

                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              isSelected ? 'border-[#4285F4] bg-[#4285F4] text-white' : 'border-slate-300 bg-white'
                            }`}>
                              {isSelected && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: CONTENT USEFULNESS */}
                {currentStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-blue-600 text-xs font-bold uppercase tracking-wider">
                        <Zap className="w-3.5 h-3.5 text-amber-500" />
                        <span>Step 2: Practicality</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
                        How useful was the content?
                      </h2>
                      <p className="text-sm text-slate-500">
                        Did you get actionable AI knowledge or just buzzwords?
                      </p>
                    </div>

                    {/* Animated 1-5 Star & Level System */}
                    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-4">
                      <div className="flex items-center justify-center gap-2 sm:gap-4">
                        {[1, 2, 3, 4, 5].map((star) => {
                          const isFilled = star <= contentRating;
                          return (
                            <button
                              key={star}
                              type="button"
                              onClick={() => {
                                sound.playSelect();
                                setContentRating(star);
                              }}
                              className="p-2 sm:p-3 rounded-2xl hover:scale-125 transition-transform active:scale-95 group focus:outline-none"
                              id={`content-star-${star}`}
                            >
                              <Star
                                className={`w-8 h-8 sm:w-12 sm:h-12 transition-colors ${
                                  isFilled
                                    ? 'fill-amber-400 text-amber-400 filter drop-shadow-md'
                                    : 'text-slate-300 group-hover:text-amber-200'
                                }`}
                              />
                              <span className="block text-xs font-bold text-slate-600 mt-1">{star} / 5</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Dynamic Content Verdict Badge */}
                      <div className="pt-2">
                        <div className="inline-block px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-xs font-medium text-sm text-slate-800">
                          {contentRating === 1 && "🥱 1/5: Felt like an intro to a Google search box"}
                          {contentRating === 2 && "🤔 2/5: A couple of neat tidbits, but wanted deeper code"}
                          {contentRating === 3 && "👍 3/5: Solid, good fundamentals and clear examples"}
                          {contentRating === 4 && "⚡ 4/5: Super practical! Built things I can show off"}
                          {contentRating === 5 && "🧠 5/5: 10x AI Engineer Mode Unlocked! Mind officially expanded"}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: SPEAKER / TRAINER RATING */}
                {currentStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-blue-600 text-xs font-bold uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Step 3: Presenter Vibes</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
                        How was the speaker / trainer?
                      </h2>
                      <p className="text-sm text-slate-500">
                        Rate the trainer's stage energy, clarity, and handling of tricky questions:
                      </p>
                    </div>

                    {/* Overall Speaker Score */}
                    <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 flex items-center justify-between">
                      <span className="font-bold text-sm text-blue-900">Overall Trainer Score:</span>
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((score) => (
                          <button
                            key={score}
                            type="button"
                            onClick={() => {
                              sound.playSelect();
                              setSpeakerRating(score);
                            }}
                            className={`w-9 h-9 rounded-xl font-bold text-sm transition-all ${
                              speakerRating === score
                                ? 'bg-blue-600 text-white shadow-sm scale-105'
                                : 'bg-white text-slate-700 hover:bg-blue-100 border border-slate-200'
                            }`}
                          >
                            {score}★
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Sub-Aspect Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      
                      {/* Energy */}
                      <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                        <div className="text-xs font-bold text-slate-700 flex items-center gap-1">
                          <span>⚡ Energy & Vibe</span>
                        </div>
                        <div className="flex justify-between gap-1">
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => {
                                sound.playPop();
                                setSpeakerAspects({ ...speakerAspects, energy: lvl });
                              }}
                              className={`flex-1 py-1 rounded-lg text-xs font-bold transition-all ${
                                speakerAspects.energy === lvl
                                  ? 'bg-amber-500 text-white'
                                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                        <span className="text-[11px] text-slate-500 block text-center">
                          {speakerAspects.energy >= 4 ? '🔥 High Wattage' : 'Calm & Steady'}
                        </span>
                      </div>

                      {/* Clarity */}
                      <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                        <div className="text-xs font-bold text-slate-700 flex items-center gap-1">
                          <span>🎯 Clarity</span>
                        </div>
                        <div className="flex justify-between gap-1">
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => {
                                sound.playPop();
                                setSpeakerAspects({ ...speakerAspects, clarity: lvl });
                              }}
                              className={`flex-1 py-1 rounded-lg text-xs font-bold transition-all ${
                                speakerAspects.clarity === lvl
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                        <span className="text-[11px] text-slate-500 block text-center">
                          {speakerAspects.clarity >= 4 ? '✨ Crystal Clear' : 'Complex Concepts'}
                        </span>
                      </div>

                      {/* Q&A / Memes */}
                      <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                        <div className="text-xs font-bold text-slate-700 flex items-center gap-1">
                          <span>🤝 Q&A / Approachable</span>
                        </div>
                        <div className="flex justify-between gap-1">
                          {[1, 2, 3, 4, 5].map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => {
                                sound.playPop();
                                setSpeakerAspects({ ...speakerAspects, qna: lvl });
                              }}
                              className={`flex-1 py-1 rounded-lg text-xs font-bold transition-all ${
                                speakerAspects.qna === lvl
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                              }`}
                            >
                              {lvl}
                            </button>
                          ))}
                        </div>
                        <span className="text-[11px] text-slate-500 block text-center">
                          {speakerAspects.qna >= 4 ? '🙌 Super Helpful' : 'Answered basics'}
                        </span>
                      </div>

                    </div>
                  </motion.div>
                )}

                {/* STEP 4: FAVORITE PART (MULTI-SELECT) */}
                {currentStep === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-blue-600 text-xs font-bold uppercase tracking-wider">
                        <Heart className="w-3.5 h-3.5 text-red-500" />
                        <span>Step 4: The Highlights</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
                        What was your favorite part?
                      </h2>
                      <p className="text-sm text-slate-500">
                        Select all that hit the mark (multi-select enabled):
                      </p>
                    </div>

                    {/* Topic Chips Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {TOPICS_LIST.map((topic) => {
                        const isSelected = favoriteTopics.includes(topic.id);
                        return (
                          <motion.button
                            key={topic.id}
                            type="button"
                            onClick={() => toggleFavoriteTopic(topic.id)}
                            whileTap={{ scale: 0.98 }}
                            id={`topic-chip-${topic.id.toLowerCase().replace(/\s+/g, '-')}`}
                            className={`p-3.5 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                              isSelected
                                ? 'border-blue-600 bg-blue-50/80 shadow-xs'
                                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{topic.icon}</span>
                              <div>
                                <div className="font-bold text-sm text-slate-900">{topic.label}</div>
                                <div className="text-xs text-slate-500">{topic.desc}</div>
                              </div>
                            </div>

                            <div className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold transition-colors ${
                              isSelected ? 'bg-blue-600 text-white' : 'border border-slate-300 bg-white'
                            }`}>
                              {isSelected && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 5: HOW MUCH AI DID YOU LEARN? (DYNAMIC SLIDER) */}
                {currentStep === 5 && (
                  <motion.div
                    key="step-5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-blue-600 text-xs font-bold uppercase tracking-wider">
                        <Lightbulb className="w-3.5 h-3.5 text-yellow-500" />
                        <span>Step 5: Cognitive Growth</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
                        How much AI did you learn?
                      </h2>
                      <p className="text-sm text-slate-500">
                        Drag the slider to reflect your brain's new neural weights:
                      </p>
                    </div>

                    {/* Interactive Slider Card */}
                    <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 space-y-6 text-center shadow-xs">
                      
                      {/* Big Percentage Display with Dynamic Color */}
                      <div className="flex flex-col items-center">
                        <motion.div 
                          key={learningPercentage}
                          initial={{ scale: 0.9 }}
                          animate={{ scale: 1 }}
                          className="font-display font-black text-5xl sm:text-6xl tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
                        >
                          {learningPercentage}%
                        </motion.div>
                        
                        {/* Dynamic Funny Threshold Message */}
                        <div className={`mt-2 text-base sm:text-lg font-bold ${learningTier.color} transition-all`}>
                          {learningTier.text}
                        </div>
                      </div>

                      {/* Slider Input */}
                      <div className="space-y-3 px-2 sm:px-6">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={learningPercentage}
                          onChange={(e) => setLearningPercentage(Number(e.target.value))}
                          id="learning-slider"
                          className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />

                        {/* Slider Milestones */}
                        <div className="flex justify-between text-[11px] font-semibold text-slate-400 px-1">
                          <span>0% 💀</span>
                          <span>25% 📖</span>
                          <span>50% 😎</span>
                          <span>75% 🤖</span>
                          <span>100% 🔥</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 6: WHAT SHOULD WE IMPROVE? (ROAST US CONSTRUCTIVELY) */}
                {currentStep === 6 && (
                  <motion.div
                    key="step-6"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-blue-600 text-xs font-bold uppercase tracking-wider">
                        <Tag className="w-3.5 h-3.5" />
                        <span>Step 6: Constructive Roasts</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
                        What should we improve?
                      </h2>
                      <p className="text-sm text-slate-500">
                        Tell us what you loved, what fell flat, and what we should level up next time.
                      </p>
                    </div>

                    {/* Text Area */}
                    <div className="space-y-2">
                      <textarea
                        rows={4}
                        value={improvementFeedback}
                        onChange={(e) => setImprovementFeedback(e.target.value)}
                        placeholder="Don't be shy. Roast us constructively 😂"
                        id="improvement-textarea"
                        className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all text-sm text-slate-800 placeholder:text-slate-400 resize-none"
                      />

                      {/* Quick Suggestion Chips */}
                      <div className="space-y-1.5 pt-1">
                        <span className="text-xs font-bold text-slate-500">Quick taps to add:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {quickRoastSuggestions.map((sug, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => {
                                sound.playPop();
                                setImprovementFeedback(prev => prev ? `${prev} ${sug}` : sug);
                              }}
                              className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 text-xs font-medium text-slate-700 transition-colors"
                            >
                              + {sug}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 7: RECOMMENDATION & OPTIONAL CONTACT */}
                {currentStep === 7 && (
                  <motion.div
                    key="step-7"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 text-blue-600 text-xs font-bold uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Final Step: Recommendation</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
                        Would you recommend this Bootcamp?
                      </h2>
                      <p className="text-sm text-slate-500">
                        Would you vouch for this to your classmates and builder friends?
                      </p>
                    </div>

                    {/* Recommendation Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      
                      <button
                        type="button"
                        id="rec-yes-btn"
                        onClick={() => {
                          sound.playSelect();
                          setRecommendation('yes');
                        }}
                        className={`p-4 rounded-2xl border-2 text-center transition-all ${
                          recommendation === 'yes'
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-md ring-2 ring-emerald-500/20'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="text-2xl mb-1">🚀</div>
                        <div className="font-bold text-sm">100% YES</div>
                        <div className="text-xs text-slate-500">Must attend event!</div>
                      </button>

                      <button
                        type="button"
                        id="rec-maybe-btn"
                        onClick={() => {
                          sound.playSelect();
                          setRecommendation('maybe');
                        }}
                        className={`p-4 rounded-2xl border-2 text-center transition-all ${
                          recommendation === 'maybe'
                            ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-md ring-2 ring-amber-500/20'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="text-2xl mb-1">🤔</div>
                        <div className="font-bold text-sm">Maybe</div>
                        <div className="text-xs text-slate-500">Depends on syllabus</div>
                      </button>

                      <button
                        type="button"
                        id="rec-no-btn"
                        onClick={() => {
                          sound.playSelect();
                          setRecommendation('no');
                        }}
                        className={`p-4 rounded-2xl border-2 text-center transition-all ${
                          recommendation === 'no'
                            ? 'border-red-500 bg-red-50 text-red-900 shadow-md ring-2 ring-red-500/20'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="text-2xl mb-1">💀</div>
                        <div className="font-bold text-sm">Absolutely not</div>
                        <div className="text-xs text-slate-500">Needs total rework</div>
                      </button>

                    </div>

                    {/* Optional Identity & Goodies Raffle Claim Fields */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                          <HelpCircle className="w-4 h-4 text-blue-500" />
                          <span>Goodie Raffle & Certificate Info (Optional)</span>
                        </div>
                        <span className="text-[11px] text-slate-400 font-medium">Anonymous allowed</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                          <input
                            type="text"
                            value={attendeeName}
                            onChange={(e) => setAttendeeName(e.target.value)}
                            placeholder="e.g. Alex Rivera"
                            id="attendee-name-input"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">Email for Goodie Raffle</label>
                          <input
                            type="email"
                            value={attendeeEmail}
                            onChange={(e) => setAttendeeEmail(e.target.value)}
                            placeholder="alex@college.edu"
                            id="attendee-email-input"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Role / Major</label>
                        <input
                          type="text"
                          value={attendeeRole}
                          onChange={(e) => setAttendeeRole(e.target.value)}
                          placeholder="e.g. CS Student, Fullstack Dev, ML Enthusiast"
                          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

              {/* Wizard Navigation Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-5 py-3 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-sm font-semibold transition-colors flex items-center gap-1.5 shadow-xs"
                    id="wizard-prev-btn"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    id="wizard-next-btn"
                    className="px-7 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 active:scale-95"
                  >
                    <span>Next Step</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    id="wizard-submit-btn"
                    className="px-8 py-3.5 rounded-2xl bg-[#4285F4] hover:bg-blue-600 text-white text-base font-bold shadow-xl shadow-blue-300/40 hover:scale-[1.02] transition-all flex items-center gap-2 active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Review 🎉</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Side: Reactive Robot Mascot Companion */}
            <div className="lg:col-span-4 bg-white/60 backdrop-blur-md rounded-[32px] p-6 border border-white/60 shadow-sm flex flex-col items-center text-center">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-2">
                Live Vibe Companion
              </span>
              
              <AIRobotMascot
                mood={getMascotMoodForStep()}
                message={getMascotMessageForStep()}
                size="md"
              />

              <div className="mt-4 w-full p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-left text-xs space-y-2">
                <div className="font-bold text-slate-700 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#4285F4]" />
                  <span>Review Summary Snapshot</span>
                </div>
                <div className="text-slate-600 flex justify-between">
                  <span>Overall Rating:</span>
                  <span className="font-bold text-slate-900">{overallRating} / 5</span>
                </div>
                <div className="text-slate-600 flex justify-between">
                  <span>AI Learned:</span>
                  <span className="font-bold text-[#4285F4]">{learningPercentage}%</span>
                </div>
                <div className="text-slate-600 flex justify-between">
                  <span>Topics Selected:</span>
                  <span className="font-bold text-[#34A853]">{favoriteTopics.length}</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
