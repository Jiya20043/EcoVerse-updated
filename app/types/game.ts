export interface Player {
  id: string;
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  ecoPoints: number;
  currentFloor: number;
  unlockedFloors: number[];
  avatar: Avatar;
  badges: Badge[];
  streak: number;
}

export interface Avatar {
  id: string;
  name: string;
  color: string;
  accessories: string[];
  title: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
}

export interface Floor {
  id: number;
  name: string;
  theme: string;
  description: string;
  requiredLevel: number;
  requiredXP: number;
  isUnlocked: boolean;
  isCompleted: boolean;
  rooms: Room[];
  boss: Boss;
  color: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  subtopic: string;
  content: Content[];
  quiz: Quiz;
  ecoTask: EcoTask;
  isCompleted: boolean;
  xpReward: number;
  ecoPointsReward: number;
  position: { x: number; y: number };
}

export interface Content {
  id: string;
  type: 'text' | 'video' | 'infographic' | 'interactive';
  title: string;
  data: any;
  order: number;
}

export interface Quiz {
  id: string;
  questions: Question[];
  timeLimit: number;
  passingScore: number;
  attempts: number;
  maxAttempts: number;
}

export interface Question {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'fill-blank' | 'essay';
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  points: number;
}

export interface EcoTask {
  id: string;
  title: string;
  description: string;
  instructions: string[];
  proofRequired: boolean;
  proofType: 'photo' | 'video' | 'document' | 'none';
  duration: number; // in days
  xpReward: number;
  ecoPointsReward: number;
  isCompleted: boolean;
  proofSubmitted: boolean;
  proofUrl?: string;
}

export interface Boss {
  id: string;
  name: string;
  description: string;
  requiredXP: number;
  challenge: BossChallenge;
  isDefeated: boolean;
  rewards: Reward[];
}

export interface BossChallenge {
  id: string;
  title: string;
  description: string;
  tasks: BossTask[];
  timeLimit: number;
  groupRequired: boolean;
  minParticipants: number;
}

export interface BossTask {
  id: string;
  type: 'quiz' | 'eco-action' | 'collaboration';
  title: string;
  description: string;
  points: number;
  isCompleted: boolean;
}

export interface Reward {
  id: string;
  type: 'badge' | 'avatar-item' | 'title' | 'xp' | 'eco-points';
  name: string;
  value: number;
  description: string;
}

export interface GameState {
  player: Player;
  currentFloor: Floor | null;
  currentRoom: Room | null;
  floors: Floor[];
  isInBossBattle: boolean;
  isInEcoClassroom: boolean;
  nearbyPlayers: Player[];
}
