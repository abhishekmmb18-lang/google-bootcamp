import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  Star, 
  Flame, 
  Sparkles, 
  Zap, 
  Heart, 
  MessageSquare, 
  Quote, 
  Filter,
  CheckCircle2
} from 'lucide-react';
import { ReviewItem, VibeStats } from '../types';
import { TOPICS_LIST } from '../data/mockReviews';
import { sound } from '../utils/sound';

interface LiveStatsSectionProps {
  stats: VibeStats;
  reviews: ReviewItem[];
  onReviewNow: () => void;
}

export default function LiveStatsSection({ stats, reviews, onReviewNow }: LiveStatsSectionProps) {
  const [filterSentiment, setFilterSentiment] = useState<'all' | 'positive' | 'spicy'>('all');

  const filteredReviews = reviews.filter(rev => {
    if (filterSentiment === 'all') return true;
    if (filterSentiment === 'positive') return rev.overallRating >= 4;
    if (filterSentiment === 'spicy') return rev.overallRating <= 3 || rev.sentiment === 'spicy';
    return true;
  });

  return (
    <section id="vibe-check" className="py-16 md:py-24 relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#4285F4]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#34A853]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/60 text-[#4285F4] text-xs font-bold uppercase tracking-wider shadow-sm shadow-blue-900/5"
          >
            <BarChart3 className="w-4 h-4 text-[#4285F4]" />
            <span>Live Community Metrics</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#202124] tracking-tight"
          >
            Bootcamp Vibe Check 📊
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed"
          >
            Real-time aggregate data crunched from verified attendee reviews and cognitive feedback loops.
          </motion.p>
        </div>

        {/* 4 Major Metric Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          
          {/* Stat 1: Overall Rating */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-[32px] bg-white/70 backdrop-blur-md border border-white/80 shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Overall Score</span>
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-[#FBBC05] flex items-center justify-center">
                <Star className="w-5 h-5 fill-[#FBBC05] text-[#FBBC05]" />
              </div>
            </div>
            
            <div className="my-3">
              <div className="font-display font-black text-4xl text-slate-900">
                {stats.averageRating.toFixed(1)} <span className="text-xl font-normal text-slate-400">/ 5.0</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-amber-600 font-semibold mt-1">
                <span>⭐⭐⭐⭐⭐</span>
                <span className="text-slate-500 font-normal">({stats.totalReviews} reviews)</span>
              </div>
            </div>

            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-[#FBBC05] h-full rounded-full transition-all duration-1000" 
                style={{ width: `${(stats.averageRating / 5) * 100}%` }}
              />
            </div>
          </motion.div>

          {/* Stat 2: Loved the AI Sessions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-[32px] bg-white/70 backdrop-blur-md border border-white/80 shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">AI Tool Mastery</span>
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#4285F4] flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
            </div>
            
            <div className="my-3">
              <div className="font-display font-black text-4xl text-[#4285F4]">
                92%
              </div>
              <div className="text-xs text-slate-500 font-medium mt-1">
                Loved the live AI & Gemini sessions
              </div>
            </div>

            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-[#4285F4] h-full rounded-full transition-all duration-1000" style={{ width: '92%' }} />
            </div>
          </motion.div>

          {/* Stat 3: Recommendation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-[32px] bg-white/70 backdrop-blur-md border border-white/80 shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Advocacy</span>
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#34A853] flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
            </div>
            
            <div className="my-3">
              <div className="font-display font-black text-4xl text-[#34A853]">
                {stats.recommendPercentage}%
              </div>
              <div className="text-xs text-slate-500 font-medium mt-1">
                Would 100% recommend to friends
              </div>
            </div>

            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-[#34A853] h-full rounded-full transition-all duration-1000" 
                style={{ width: `${stats.recommendPercentage}%` }}
              />
            </div>
          </motion.div>

          {/* Stat 4: Hands-on Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-[32px] bg-white/70 backdrop-blur-md border border-white/80 shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Demand</span>
              <div className="w-8 h-8 rounded-xl bg-red-50 text-[#EA4335] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>
            
            <div className="my-3">
              <div className="font-display font-black text-4xl text-[#EA4335]">
                {stats.handsOnInterestPercentage}%
              </div>
              <div className="text-xs text-slate-500 font-medium mt-1">
                Want more hands-on hack labs
              </div>
            </div>

            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-[#EA4335] h-full rounded-full transition-all duration-1000" 
                style={{ width: `${stats.handsOnInterestPercentage}%` }}
              />
            </div>
          </motion.div>

        </div>

        {/* Detailed Breakdowns: Ratings Curve + Favorite Topics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Ratings Distribution */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
              <span>Ratings Distribution Curve</span>
            </h3>

            <div className="space-y-3 pt-2">
              {([5, 4, 3, 2, 1] as const).map((rating) => {
                const count = stats.ratingDistribution[rating] || 0;
                const pct = stats.totalReviews > 0 ? Math.round((count / stats.totalReviews) * 100) : 0;
                
                return (
                  <div key={rating} className="flex items-center gap-3 text-xs">
                    <span className="w-12 font-bold text-slate-700 flex items-center gap-1">
                      <span>{rating}</span>
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    </span>
                    
                    <div className="flex-1 bg-slate-100 h-3.5 rounded-full overflow-hidden">
                      <motion.div
                        className="bg-blue-600 h-full rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                      />
                    </div>

                    <span className="w-10 text-right font-mono font-semibold text-slate-500">
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Favorite Session Highlights */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500 fill-red-400" />
              <span>Top Favorite Highlights</span>
            </h3>

            <div className="space-y-3 pt-2">
              {TOPICS_LIST.slice(0, 5).map((topic) => {
                const count = stats.topicPopularity[topic.id] || 0;
                const pct = stats.totalReviews > 0 ? Math.min(100, Math.round((count / stats.totalReviews) * 100)) : 40;

                return (
                  <div key={topic.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-slate-700">
                      <span className="flex items-center gap-1.5">
                        <span>{topic.icon}</span>
                        <span>{topic.label}</span>
                      </span>
                      <span className="font-mono text-slate-500">{pct}% interest</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <motion.div
                        className="bg-emerald-500 h-full rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Live Attendee Quotes Ticker / Stream */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display font-black text-xl text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <span>Live Feed of Attendee Roasts & Praises</span>
              </h3>
              <p className="text-xs text-slate-500">Unfiltered quotes straight from the bootcamp floor</p>
            </div>

            {/* Sentiment Filter Tabs */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs">
              <button
                onClick={() => {
                  sound.playPop();
                  setFilterSentiment('all');
                }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  filterSentiment === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({reviews.length})
              </button>
              <button
                onClick={() => {
                  sound.playPop();
                  setFilterSentiment('positive');
                }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  filterSentiment === 'positive' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600 hover:text-emerald-700'
                }`}
              >
                Loved It (4-5★)
              </button>
              <button
                onClick={() => {
                  sound.playPop();
                  setFilterSentiment('spicy');
                }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  filterSentiment === 'spicy' ? 'bg-white text-purple-700 shadow-xs' : 'text-slate-600 hover:text-purple-700'
                }`}
              >
                Spicy Roasts 🌶️
              </button>
            </div>
          </div>

          {/* Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {filteredReviews.map((rev) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-3 relative group"
              >
                <Quote className="w-8 h-8 text-slate-100 absolute top-3 right-3 -z-0" />
                
                <div className="space-y-2 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.overallRating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>

                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-mono text-slate-600">
                      {rev.learningPercentage}% AI Learned
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                    "{rev.improvementFeedback}"
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-bold text-slate-700">
                    {rev.name || 'Anonymous Student'} {rev.role && `• ${rev.role}`}
                  </span>
                  <span>{rev.attendanceHonesty === 'yes_obviously' ? '😎 Attended' : '💀 Physical'}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Review Now CTA at bottom of stats */}
          <div className="pt-8 text-center">
            <button
              onClick={() => {
                sound.playSelect();
                onReviewNow();
              }}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Add Your Voice to the Vibe Check</span>
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            </button>
          </div>

        </div>

      </div>

    </section>
  );
}
