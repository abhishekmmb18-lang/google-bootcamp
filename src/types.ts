export type OverallRatingType = 1 | 2 | 3 | 4 | 5;

export interface ReviewItem {
  id: string;
  name?: string;
  email?: string;
  role?: string;
  attendanceHonesty: 'yes_obviously' | 'physically_only';
  overallRating: OverallRatingType;
  contentRating: number; // 1-5
  speakerRating: number; // 1-5
  favoriteTopics: string[];
  learningPercentage: number; // 0 - 100
  improvementFeedback: string;
  recommendation: 'yes' | 'maybe' | 'no';
  timestamp: string;
  raffleCode?: string;
  sentiment?: 'positive' | 'neutral' | 'spicy';
}

export interface GoodieItem {
  id: string;
  name: string;
  emoji: string;
  description: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  color: string;
  tag: string;
}

export interface VibeStats {
  totalReviews: number;
  averageRating: number;
  recommendPercentage: number;
  handsOnInterestPercentage: number;
  topSession: string;
  learningAvgPercentage: number;
  ratingDistribution: Record<1 | 2 | 3 | 4 | 5, number>;
  topicPopularity: Record<string, number>;
}
