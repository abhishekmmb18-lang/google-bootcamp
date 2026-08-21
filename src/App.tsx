import { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AttendanceCard from './components/AttendanceCard';
import ReviewWizard from './components/ReviewWizard';
import SubmissionSuccess from './components/SubmissionSuccess';
import GoodiesSection from './components/GoodiesSection';
import LiveStatsSection from './components/LiveStatsSection';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';
import { ReviewItem, VibeStats } from './types';
import { INITIAL_REVIEWS } from './data/mockReviews';
import { sound } from './utils/sound';

export default function App() {
  // Load saved reviews or fall back to seed data
  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('google_ai_bootcamp_reviews');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // fallback
        }
      }
    }
    return INITIAL_REVIEWS;
  });

  // State for current attendee session
  const [attendanceHonesty, setAttendanceHonesty] = useState<'yes_obviously' | 'physically_only'>('yes_obviously');
  const [hasStartedReview, setHasStartedReview] = useState(false);
  const [submittedReview, setSubmittedReview] = useState<ReviewItem | null>(null);

  // Organizer configurable parameters
  const [goodieStatusMessage, setGoodieStatusMessage] = useState<string>(
    "You're entered for the giveaway! Your certificate is ready! 🎁"
  );
  const [goodieDisclaimer, setGoodieDisclaimer] = useState<string>(
    "Goodies may be limited. But our gratitude isn't. ❤️"
  );
  const [adminOpen, setAdminOpen] = useState(false);

  // Persist reviews locally
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('google_ai_bootcamp_reviews', JSON.stringify(reviews));
    }
  }, [reviews]);

  // Compute live vibe check statistics
  const stats: VibeStats = useMemo(() => {
    if (reviews.length === 0) {
      return {
        totalReviews: 0,
        averageRating: 5,
        recommendPercentage: 100,
        handsOnInterestPercentage: 76,
        topSession: 'AI Tools',
        learningAvgPercentage: 85,
        ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        topicPopularity: {}
      };
    }

    const total = reviews.length;
    const sumRating = reviews.reduce((acc, r) => acc + r.overallRating, 0);
    const avgRating = sumRating / total;

    const recommendCount = reviews.filter(r => r.recommendation === 'yes').length;
    const recommendPct = Math.round((recommendCount / total) * 100);

    const handsOnCount = reviews.filter(r => 
      r.favoriteTopics.includes('Hands-on Activities') || r.favoriteTopics.includes('Projects')
    ).length;
    const handsOnPct = Math.round((handsOnCount / total) * 100);

    const sumLearning = reviews.reduce((acc, r) => acc + r.learningPercentage, 0);
    const avgLearning = Math.round(sumLearning / total);

    const dist: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    const topicsMap: Record<string, number> = {};

    reviews.forEach(r => {
      dist[r.overallRating] = (dist[r.overallRating] || 0) + 1;
      r.favoriteTopics.forEach(t => {
        topicsMap[t] = (topicsMap[t] || 0) + 1;
      });
    });

    return {
      totalReviews: total,
      averageRating: avgRating,
      recommendPercentage: recommendPct,
      handsOnInterestPercentage: handsOnPct || 76,
      topSession: 'AI Tools',
      learningAvgPercentage: avgLearning,
      ratingDistribution: dist,
      topicPopularity: topicsMap
    };
  }, [reviews]);

  // Handle Review Submission
  const handleSubmitReview = (newReviewData: Omit<ReviewItem, 'id' | 'timestamp' | 'raffleCode'>) => {
    const randomRaffleNumber = Math.floor(1000 + Math.random() * 9000);
    const newReview: ReviewItem = {
      ...newReviewData,
      id: `rev-${Date.now()}`,
      timestamp: new Date().toISOString(),
      raffleCode: `AI-BOOT-${randomRaffleNumber}`
    };

    setReviews(prev => [newReview, ...prev]);
    setSubmittedReview(newReview);

    // Smooth scroll to submission card
    setTimeout(() => {
      const el = document.getElementById('review-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Add random realistic test submission for Organizer testing
  const handleAddTestReview = () => {
    const sampleNames = ['Rohan Kapoor', 'Elena Zhao', 'Marcus Sterling', 'Tara Chen', 'Vikram Singh'];
    const sampleRoles = ['AI Researcher', 'Fullstack Dev', 'Sophomore CS', 'Product Hacker'];
    const sampleRoasts = [
      'The multi-agent live demo was fire! Please add more GPU memory to the lab machines next time.',
      'Speakers explained prompt chaining super intuitively. Great vibe, 10/10.',
      'Enjoyed the networking! Needs a bit more coffee during the 3pm slump though ☕',
      'Honestly blew my expectations out of the water. Ready for Bootcamp 2.0.'
    ];

    const randomOverall = (Math.floor(Math.random() * 2) + 4) as 4 | 5;
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const randomName = sampleNames[Math.floor(Math.random() * sampleNames.length)];
    const randomRole = sampleRoles[Math.floor(Math.random() * sampleRoles.length)];
    const randomRoast = sampleRoasts[Math.floor(Math.random() * sampleRoasts.length)];

    const testRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      name: randomName,
      email: `${randomName.toLowerCase().replace(/\s+/g, '.')}@test.edu`,
      role: randomRole,
      attendanceHonesty: 'yes_obviously',
      overallRating: randomOverall,
      contentRating: 5,
      speakerRating: 5,
      favoriteTopics: ['AI Tools', 'Prompt Engineering', 'Hands-on Activities'],
      learningPercentage: Math.floor(75 + Math.random() * 25),
      improvementFeedback: randomRoast,
      recommendation: 'yes',
      timestamp: new Date().toISOString(),
      raffleCode: `AI-BOOT-${randomNum}`,
      sentiment: 'positive'
    };

    setReviews(prev => [testRev, ...prev]);
  };

  const handleClearReviews = () => {
    setReviews(INITIAL_REVIEWS);
    if (typeof window !== 'undefined') {
      localStorage.setItem('google_ai_bootcamp_reviews', JSON.stringify(INITIAL_REVIEWS));
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative text-slate-900 bg-slate-50 selection:bg-blue-500 selection:text-white">
      {/* Floating Particles & Ambient Gradient Background */}
      <ParticlesBackground />

      {/* Navigation Header */}
      <Navbar
        onOpenAdmin={() => setAdminOpen(true)}
        reviewCount={reviews.length}
        onScrollToSection={scrollToSection}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* 1. Hero Section */}
        <HeroSection
          onScrollToReview={() => scrollToSection('review-section')}
          reviewCount={reviews.length}
        />

        {/* 2. Funny Attendance Reality Check */}
        {!submittedReview && (
          <AttendanceCard
            value={attendanceHonesty}
            onChange={(val) => {
              setAttendanceHonesty(val);
              setHasStartedReview(true);
            }}
            onProceed={() => {
              setHasStartedReview(true);
              scrollToSection('review-section');
            }}
          />
        )}

        {/* 3. Review Wizard OR Submission Success Screen */}
        <div id="review-section" className="scroll-mt-20">
          {submittedReview ? (
            <SubmissionSuccess
              review={submittedReview}
              goodieStatusMessage={goodieStatusMessage}
              onReset={() => {
                setSubmittedReview(null);
                setHasStartedReview(false);
              }}
              onViewVibeCheck={() => scrollToSection('vibe-check')}
            />
          ) : (
            <ReviewWizard
              attendanceHonesty={attendanceHonesty}
              onSubmitReview={handleSubmitReview}
            />
          )}
        </div>

        {/* 4. Goodies & Swag Hub Section */}
        <GoodiesSection
          onClaimClick={() => scrollToSection('review-section')}
          customDisclaimer={goodieDisclaimer}
        />

        {/* 5. Live Feedback Statistics (Vibe Check) */}
        <LiveStatsSection
          stats={stats}
          reviews={reviews}
          onReviewNow={() => scrollToSection('review-section')}
        />

      </main>

      {/* Footer */}
      <Footer
        onScrollToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* Organizer Admin Dashboard Modal */}
      <AdminDashboard
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        reviews={reviews}
        stats={stats}
        onAddTestReview={handleAddTestReview}
        onClearReviews={handleClearReviews}
        goodieStatusMessage={goodieStatusMessage}
        setGoodieStatusMessage={setGoodieStatusMessage}
        goodieDisclaimer={goodieDisclaimer}
        setGoodieDisclaimer={setGoodieDisclaimer}
      />

    </div>
  );
}
