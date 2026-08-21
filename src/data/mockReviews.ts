import { ReviewItem, GoodieItem } from '../types';

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-001',
    name: 'Aarav Sharma',
    email: 'aarav.ai@college.edu',
    role: 'CS Undergrad',
    attendanceHonesty: 'yes_obviously',
    overallRating: 5,
    contentRating: 5,
    speakerRating: 5,
    favoriteTopics: ['AI Tools', 'Prompt Engineering', 'Hands-on Activities'],
    learningPercentage: 88,
    improvementFeedback: 'The Gemini Live API demo was mindblowing! Next time please provide more snacks and double the prompt hacking session.',
    recommendation: 'yes',
    timestamp: '2026-08-21T02:15:00Z',
    raffleCode: 'AI-BOOT-9821',
    sentiment: 'positive'
  },
  {
    id: 'rev-002',
    name: 'Priya Patel',
    email: 'priya.code@techuni.ac.in',
    role: 'Frontend Dev',
    attendanceHonesty: 'yes_obviously',
    overallRating: 5,
    contentRating: 4,
    speakerRating: 5,
    favoriteTopics: ['Projects', 'AI Tools', 'Mentorship'],
    learningPercentage: 92,
    improvementFeedback: 'Speakers had crazy good energy! Hands-on code repo was well structured. Keep this going every semester!',
    recommendation: 'yes',
    timestamp: '2026-08-21T01:40:00Z',
    raffleCode: 'AI-BOOT-4412',
    sentiment: 'positive'
  },
  {
    id: 'rev-003',
    name: 'Devon Vance',
    role: 'Student Hacker',
    attendanceHonesty: 'physically_only',
    overallRating: 4,
    contentRating: 4,
    speakerRating: 4,
    favoriteTopics: ['Prompt Engineering', 'Sessions'],
    learningPercentage: 65,
    improvementFeedback: 'Came because my friend dragged me, left wanting to train my own agents. AC in hall 3 was freezing though 🥶',
    recommendation: 'yes',
    timestamp: '2026-08-20T22:30:00Z',
    raffleCode: 'AI-BOOT-7721',
    sentiment: 'positive'
  },
  {
    id: 'rev-004',
    name: 'Sneha Roy',
    email: 'sneha.r@design.org',
    role: 'UI/UX Designer',
    attendanceHonesty: 'yes_obviously',
    overallRating: 5,
    contentRating: 5,
    speakerRating: 5,
    favoriteTopics: ['AI Tools', 'Networking', 'Projects'],
    learningPercentage: 95,
    improvementFeedback: 'As a designer, learning multimodal prompt chaining opened up whole new workflows. 10/10 would attend again.',
    recommendation: 'yes',
    timestamp: '2026-08-20T21:10:00Z',
    raffleCode: 'AI-BOOT-3109',
    sentiment: 'positive'
  },
  {
    id: 'rev-005',
    name: 'Karthik N.',
    role: 'Data Science Major',
    attendanceHonesty: 'yes_obviously',
    overallRating: 4,
    contentRating: 4,
    speakerRating: 5,
    favoriteTopics: ['Prompt Engineering', 'Hands-on Activities', 'Mentorship'],
    learningPercentage: 80,
    improvementFeedback: 'The Q&A was super thorough. Maybe add a dedicated Discord channel for continued hackathon team formation!',
    recommendation: 'yes',
    timestamp: '2026-08-20T19:45:00Z',
    raffleCode: 'AI-BOOT-6523',
    sentiment: 'positive'
  },
  {
    id: 'rev-006',
    name: 'Ananya M.',
    attendanceHonesty: 'physically_only',
    overallRating: 3,
    contentRating: 3,
    speakerRating: 4,
    favoriteTopics: ['Networking'],
    learningPercentage: 45,
    improvementFeedback: 'Good intro for complete beginners, but needed slightly more advanced architecture breakdowns in the second half.',
    recommendation: 'maybe',
    timestamp: '2026-08-20T18:20:00Z',
    raffleCode: 'AI-BOOT-1194',
    sentiment: 'neutral'
  }
];

export const GOODIE_LIST: GoodieItem[] = [
  {
    id: 'goodie-stickers',
    name: 'AI Holographic Sticker Pack',
    emoji: '🎒',
    description: 'Ultra-glossy die-cut Google AI & Gemini vinyl stickers for your laptop & water bottle.',
    rarity: 'Common',
    color: 'from-blue-500/20 to-blue-600/10 border-blue-200',
    tag: 'Guaranteed with review'
  },
  {
    id: 'goodie-cert',
    name: 'Verified AI Bootcamp Certificate',
    emoji: '🪪',
    description: 'Instant verifiable digital credential with your custom attendee ID & badge.',
    rarity: 'Common',
    color: 'from-emerald-500/20 to-emerald-600/10 border-emerald-200',
    tag: 'Instant download'
  },
  {
    id: 'goodie-cheatsheet',
    name: 'AI Prompt & Architect Cheat Sheet',
    emoji: '🤖',
    description: 'High-density curated PDF reference guide for Zero-shot, Few-shot, and Agent chains.',
    rarity: 'Rare',
    color: 'from-amber-500/20 to-amber-600/10 border-amber-200',
    tag: 'Digital Pack'
  },
  {
    id: 'goodie-mug',
    name: 'Matte Black AI Engineer Mug',
    emoji: '☕',
    description: 'Ceramic coffee tumbler that reads "Converting Coffee into Embeddings since 2026".',
    rarity: 'Rare',
    color: 'from-purple-500/20 to-purple-600/10 border-purple-200',
    tag: 'Giveaway raffle'
  },
  {
    id: 'goodie-tshirt',
    name: 'Limited Edition Bootcamp T-Shirt',
    emoji: '👕',
    description: 'Heavyweight organic cotton tee featuring futuristic Google AI neural artwork.',
    rarity: 'Epic',
    color: 'from-indigo-500/20 to-indigo-600/10 border-indigo-200',
    tag: 'Top 50 Attendees'
  },
  {
    id: 'goodie-award',
    name: 'Best Constructive Feedback Award',
    emoji: '🏆',
    description: 'Special Google Developer swag trophy + $100 Google Cloud credit voucher.',
    rarity: 'Legendary',
    color: 'from-red-500/20 to-red-600/10 border-red-200',
    tag: 'Jury selection'
  },
  {
    id: 'goodie-mystery',
    name: 'Mystery AI Goodie Box',
    emoji: '🎁',
    description: 'Special unboxing package containing secret dev peripherals and tech goodies.',
    rarity: 'Legendary',
    color: 'from-violet-500/20 to-pink-600/10 border-violet-200',
    tag: 'Grand lucky draw'
  }
];

export const TOPICS_LIST = [
  { id: 'AI Tools', label: 'AI Tools', icon: '🤖', desc: 'Gemini, Code Assist, APIs' },
  { id: 'Projects', label: 'Projects', icon: '💡', desc: 'End-to-end fullstack builds' },
  { id: 'Prompt Engineering', label: 'Prompt Engineering', icon: '🧠', desc: 'System instructions & chaining' },
  { id: 'Mentorship', label: 'Mentorship', icon: '👨‍🏫', desc: '1-on-1 industry advice' },
  { id: 'Hands-on Activities', label: 'Hands-on Activities', icon: '💻', desc: 'Live coding & debug challenges' },
  { id: 'Sessions', label: 'Keynote Sessions', icon: '🎤', desc: 'Future of Agentic Tech' },
  { id: 'Networking', label: 'Networking', icon: '🤝', desc: 'Meeting fellow student builders' }
];

export const OVERALL_OPTIONS = [
  {
    rating: 1,
    emoji: '😵',
    label: 'My brain has left the chat',
    sub: 'Total sensory overload or was a bit lost',
    color: 'hover:border-red-400 hover:bg-red-50/50 text-red-600'
  },
  {
    rating: 2,
    emoji: '😐',
    label: 'It was okay',
    sub: 'Decent session, has room for improvements',
    color: 'hover:border-amber-400 hover:bg-amber-50/50 text-amber-600'
  },
  {
    rating: 3,
    emoji: '🙂',
    label: 'Pretty good',
    sub: 'Solid content, picked up neat insights',
    color: 'hover:border-blue-400 hover:bg-blue-50/50 text-blue-600'
  },
  {
    rating: 4,
    emoji: '🤩',
    label: 'Loved it!',
    sub: 'High energy, great demos & vibes',
    color: 'hover:border-emerald-400 hover:bg-emerald-50/50 text-emerald-600'
  },
  {
    rating: 5,
    emoji: '🔥',
    label: 'When is Bootcamp 2.0?',
    sub: 'Legendary experience, sign me up right now',
    color: 'hover:border-purple-400 hover:bg-purple-50/50 text-purple-600'
  }
];

export const LEARNING_TIERS = [
  { min: 0, max: 15, text: 'I came for the attendance 💀', color: 'text-slate-500', mood: 'skeptical', barColor: 'bg-slate-400' },
  { min: 16, max: 40, text: 'Okay... I learned something.', color: 'text-amber-500', mood: 'curious', barColor: 'bg-amber-400' },
  { min: 41, max: 65, text: 'I can actually prompt now 😎', color: 'text-blue-500', mood: 'cool', barColor: 'bg-blue-500' },
  { min: 66, max: 89, text: "I'm becoming an AI engineer 🤖", color: 'text-emerald-500', mood: 'excited', barColor: 'bg-emerald-500' },
  { min: 90, max: 100, text: 'AGI should probably be worried. 🔥', color: 'text-purple-600 font-bold', mood: 'genius', barColor: 'bg-gradient-to-r from-purple-500 via-pink-500 to-red-500' }
];

export function getLearningTier(percentage: number) {
  return LEARNING_TIERS.find(t => percentage >= t.min && percentage <= t.max) || LEARNING_TIERS[2];
}
