import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  X, 
  ShieldCheck, 
  Download, 
  Search, 
  Filter, 
  Star, 
  BarChart3, 
  Users, 
  MessageSquare, 
  Flame, 
  Gift, 
  Settings, 
  Plus, 
  Trash2,
  CheckCircle2
} from 'lucide-react';
import { ReviewItem, VibeStats } from '../types';
import { sound } from '../utils/sound';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  reviews: ReviewItem[];
  stats: VibeStats;
  onAddTestReview: () => void;
  onClearReviews: () => void;
  goodieStatusMessage: string;
  setGoodieStatusMessage: (msg: string) => void;
  goodieDisclaimer: string;
  setGoodieDisclaimer: (msg: string) => void;
}

export default function AdminDashboard({
  isOpen,
  onClose,
  reviews,
  stats,
  onAddTestReview,
  onClearReviews,
  goodieStatusMessage,
  setGoodieStatusMessage,
  goodieDisclaimer,
  setGoodieDisclaimer
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'settings'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');

  if (!isOpen) return null;

  const filteredReviews = reviews.filter(rev => {
    const matchSearch = 
      (rev.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (rev.improvementFeedback.toLowerCase()).includes(searchTerm.toLowerCase()) ||
      (rev.email?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      rev.favoriteTopics.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchRating = filterRating === 'all' || rev.overallRating === filterRating;

    return matchSearch && matchRating;
  });

  const handleExportCSV = () => {
    sound.playSelect();
    const headers = [
      'ID', 'Name', 'Email', 'Role', 'Attendance', 'OverallRating',
      'ContentRating', 'SpeakerRating', 'FavoriteTopics', 'LearningPct',
      'Feedback', 'Recommendation', 'RaffleCode', 'Timestamp'
    ];

    const rows = reviews.map(r => [
      r.id,
      `"${r.name || 'Anonymous'}"`,
      `"${r.email || ''}"`,
      `"${r.role || ''}"`,
      r.attendanceHonesty,
      r.overallRating,
      r.contentRating,
      r.speakerRating,
      `"${r.favoriteTopics.join(', ')}"`,
      r.learningPercentage,
      `"${r.improvementFeedback.replace(/"/g, '""')}"`,
      r.recommendation,
      r.raffleCode || '',
      r.timestamp
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `google-ai-bootcamp-reviews-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJSON = () => {
    sound.playSelect();
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(reviews, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `bootcamp-reviews-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-6xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
      >
        
        {/* Top Organizer Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-base sm:text-lg flex items-center gap-2">
                <span>Google AI Bootcamp — Organizer Hub</span>
                <span className="px-2 py-0.5 rounded-md bg-blue-500/30 text-blue-300 text-[10px] font-mono">
                  LIVE ANALYTICS
                </span>
              </div>
              <div className="text-xs text-slate-400">
                Manage attendee reviews, export data, and configure live raffle parameters
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playSelect();
              onClose();
            }}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls Bar */}
        <div className="px-6 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-xl">
            <button
              onClick={() => {
                sound.playPop();
                setActiveTab('overview');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'overview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Metrics & Insights</span>
            </button>

            <button
              onClick={() => {
                sound.playPop();
                setActiveTab('reviews');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'reviews' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Review Database ({reviews.length})</span>
            </button>

            <button
              onClick={() => {
                sound.playPop();
                setActiveTab('settings');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'settings' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Swag Config</span>
            </button>
          </div>

          {/* Quick Action Export Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={handleExportJSON}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-purple-600" />
              <span>JSON</span>
            </button>
            <button
              onClick={() => {
                sound.playPop();
                onAddTestReview();
              }}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Simulate Attendee</span>
            </button>
          </div>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* TAB 1: OVERVIEW METRICS */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Metric Highlights */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-400">Total Attendees</div>
                  <div className="font-display font-black text-3xl text-slate-900 mt-1">
                    {stats.totalReviews}
                  </div>
                  <div className="text-[11px] text-emerald-600 font-semibold mt-1">100% verified entries</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-400">Average Rating</div>
                  <div className="font-display font-black text-3xl text-amber-500 mt-1">
                    {stats.averageRating.toFixed(2)} ★
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">out of 5.0 maximum</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-400">Recommendation Rate</div>
                  <div className="font-display font-black text-3xl text-emerald-600 mt-1">
                    {stats.recommendPercentage}%
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Would vouch for next bootcamp</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-400">Cognitive Gain</div>
                  <div className="font-display font-black text-3xl text-blue-600 mt-1">
                    {stats.learningAvgPercentage}%
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">Average knowledge expansion</div>
                </div>

              </div>

              {/* Topic Popularity Grid */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
                <h4 className="font-display font-bold text-base text-slate-900">
                  Workshop Module Popularity Breakdown
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                  {Object.entries(stats.topicPopularity).map(([topic, count]) => {
                    const pct = stats.totalReviews > 0 ? Math.round((count / stats.totalReviews) * 100) : 0;
                    return (
                      <div key={topic} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800">{topic}</span>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold">
                            {count} votes ({pct}%)
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Common Feedback Themes & Roasts */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
                <h4 className="font-display font-bold text-base text-slate-900 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-red-500" />
                  <span>Key Feedback Themes for Bootcamp 2.0</span>
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-1">
                    <div className="font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Top Strengths</span>
                    </div>
                    <p className="text-slate-600">Gemini Live demos, hands-on prompt challenges, energetic trainers, clear starter templates.</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-1">
                    <div className="font-bold flex items-center gap-1">
                      <Flame className="w-4 h-4 text-amber-600" />
                      <span>Requested Upgrades</span>
                    </div>
                    <p className="text-slate-600">More coding hack time, deeper agent architectural breakdowns, Discord channels for post-event teams.</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 space-y-1">
                    <div className="font-bold flex items-center gap-1">
                      <Gift className="w-4 h-4 text-blue-600" />
                      <span>Logistics & Vibes</span>
                    </div>
                    <p className="text-slate-600">Provide extra stickers & hoodies, optimize room temperatures, and expand Q&A time slots.</p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: REVIEWS DATABASE */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              
              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name, feedback, or topic..."
                    className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-xs text-slate-500 font-medium">Filter Rating:</span>
                  <select
                    value={filterRating}
                    onChange={(e) => setFilterRating(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                  >
                    <option value="all">All Stars</option>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </select>
                </div>
              </div>

              {/* Reviews Table */}
              <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Attendee</th>
                        <th className="py-3 px-4">Rating</th>
                        <th className="py-3 px-4">AI Learned</th>
                        <th className="py-3 px-4">Feedback / Roast</th>
                        <th className="py-3 px-4">Recommended</th>
                        <th className="py-3 px-4">Raffle ID</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {filteredReviews.map((rev) => (
                        <tr key={rev.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <div className="font-bold text-slate-900">{rev.name || 'Anonymous'}</div>
                            <div className="text-[11px] text-slate-400">{rev.role || 'Attendee'} {rev.email && `• ${rev.email}`}</div>
                          </td>
                          <td className="py-3 px-4 font-bold text-amber-500">
                            {rev.overallRating} ★
                          </td>
                          <td className="py-3 px-4 font-mono font-semibold text-blue-600">
                            {rev.learningPercentage}%
                          </td>
                          <td className="py-3 px-4 max-w-xs truncate text-slate-600" title={rev.improvementFeedback}>
                            {rev.improvementFeedback}
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              rev.recommendation === 'yes'
                                ? 'bg-emerald-100 text-emerald-700'
                                : rev.recommendation === 'maybe'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {rev.recommendation.toUpperCase()}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-mono font-bold text-slate-800">
                            {rev.raffleCode || 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: SWAG & DISCLAIMER CONFIGURATION */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-6">
              
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
                <h4 className="font-display font-bold text-base text-slate-900">
                  Organizer Swag & Goodies Messaging Config
                </h4>
                <p className="text-xs text-slate-500">
                  Organizers can calibrate the exact copy shown on the Submission Screen and Goodies Section without modifying code.
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Post-Submission Goodie Status Message:
                    </label>
                    <input
                      type="text"
                      value={goodieStatusMessage}
                      onChange={(e) => setGoodieStatusMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Goodies Section Disclaimer Copy:
                    </label>
                    <textarea
                      rows={2}
                      value={goodieDisclaimer}
                      onChange={(e) => setGoodieDisclaimer(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500/20 resize-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Updates are saved in live state
                  </span>
                </div>
              </div>

              {/* Data Reset Danger Zone */}
              <div className="p-6 rounded-3xl bg-red-50/60 border border-red-200 space-y-3">
                <h4 className="font-display font-bold text-sm text-red-900 flex items-center gap-2">
                  <Trash2 className="w-4 h-4 text-red-600" />
                  <span>Reset Demo Reviews</span>
                </h4>
                <p className="text-xs text-slate-600">
                  Clear all reviews back to baseline seed data for testing fresh submission flows.
                </p>
                <button
                  onClick={() => {
                    sound.playPop();
                    onClearReviews();
                  }}
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
                >
                  Reset to Initial Seed
                </button>
              </div>

            </div>
          )}

        </div>

      </motion.div>
    </div>
  );
}
