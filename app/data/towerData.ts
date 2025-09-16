import { Floor, Room, Boss, Content, Quiz, Question, EcoTask, BossChallenge, BossTask } from '../types/game';

// Sample content for rooms
const waterConservationContent: Content[] = [
  {
    id: 'wc1',
    type: 'text',
    title: 'The Water Crisis',
    data: {
      text: 'Water is essential for life, but only 2.5% of Earth\'s water is fresh. Learn how to conserve this precious resource.'
    },
    order: 1
  },
  {
    id: 'wc2',
    type: 'infographic',
    title: 'Water Usage Statistics',
    data: {
      imageUrl: '/infographics/water-usage.png',
      facts: [
        'Average person uses 80-100 gallons per day',
        'Leaky faucets waste 3,000 gallons per year',
        'Shorter showers save 2.5 gallons per minute'
      ]
    },
    order: 2
  }
];

const wasteManagementContent: Content[] = [
  {
    id: 'wm1',
    type: 'video',
    title: 'The 3 R\'s of Waste Management',
    data: {
      videoUrl: '/videos/3rs.mp4',
      duration: 180
    },
    order: 1
  },
  {
    id: 'wm2',
    type: 'interactive',
    title: 'Waste Sorting Game',
    data: {
      gameType: 'sorting',
      items: ['plastic bottle', 'banana peel', 'newspaper', 'battery']
    },
    order: 2
  }
];

// Sample quizzes
const waterQuiz: Quiz = {
  id: 'water-quiz-1',
  questions: [
    {
      id: 'q1',
      question: 'How much water does a leaky faucet waste per year?',
      type: 'multiple-choice',
      options: ['500 gallons', '1,000 gallons', '3,000 gallons', '5,000 gallons'],
      correctAnswer: '3,000 gallons',
      explanation: 'A single leaky faucet can waste up to 3,000 gallons of water per year!',
      points: 10
    },
    {
      id: 'q2',
      question: 'True or False: Taking shorter showers can save significant amounts of water.',
      type: 'true-false',
      correctAnswer: 'true',
      explanation: 'Yes! Each minute you reduce your shower time saves about 2.5 gallons of water.',
      points: 10
    }
  ],
  timeLimit: 300, // 5 minutes
  passingScore: 70,
  attempts: 0,
  maxAttempts: 3
};

const wasteQuiz: Quiz = {
  id: 'waste-quiz-1',
  questions: [
    {
      id: 'q1',
      question: 'Which item takes the longest to decompose?',
      type: 'multiple-choice',
      options: ['Banana peel (2-5 weeks)', 'Plastic bottle (450 years)', 'Newspaper (2-6 months)', 'Cardboard (2 months)'],
      correctAnswer: 'Plastic bottle (450 years)',
      explanation: 'Plastic bottles can take up to 450 years to decompose in landfills.',
      points: 15
    }
  ],
  timeLimit: 240,
  passingScore: 80,
  attempts: 0,
  maxAttempts: 3
};

// Sample eco-tasks
const waterEcoTask: EcoTask = {
  id: 'water-task-1',
  title: 'Water Conservation Challenge',
  description: 'Track your water usage for one day and implement conservation measures',
  instructions: [
    'Record your water usage for 24 hours',
    'Identify 3 ways to reduce water consumption',
    'Implement at least 2 conservation measures',
    'Take photos as proof of your actions'
  ],
  proofRequired: true,
  proofType: 'photo',
  duration: 1,
  xpReward: 50,
  ecoPointsReward: 25,
  isCompleted: false,
  proofSubmitted: false
};

const wasteEcoTask: EcoTask = {
  id: 'waste-task-1',
  title: 'Waste Audit Challenge',
  description: 'Conduct a personal waste audit and improve your recycling habits',
  instructions: [
    'Collect all your waste for one day',
    'Categorize waste into recyclable, compostable, and landfill',
    'Identify items that could be reduced or reused',
    'Create a plan to reduce waste by 20%'
  ],
  proofRequired: true,
  proofType: 'photo',
  duration: 1,
  xpReward: 75,
  ecoPointsReward: 40,
  isCompleted: false,
  proofSubmitted: false
};

// Sample boss challenges
const waterBossChallenge: BossChallenge = {
  id: 'water-boss-1',
  title: 'Aqua Guardian Challenge',
  description: 'Prove your mastery of water conservation through real-world action',
  tasks: [
    {
      id: 'bt1',
      type: 'quiz',
      title: 'Advanced Water Knowledge',
      description: 'Answer complex questions about water systems and conservation',
      points: 50,
      isCompleted: false
    },
    {
      id: 'bt2',
      type: 'eco-action',
      title: 'Community Water Project',
      description: 'Organize a water conservation initiative in your community',
      points: 100,
      isCompleted: false
    },
    {
      id: 'bt3',
      type: 'collaboration',
      title: 'Team Water Audit',
      description: 'Work with 3+ people to conduct a school/office water audit',
      points: 75,
      isCompleted: false
    }
  ],
  timeLimit: 7, // 7 days
  groupRequired: true,
  minParticipants: 3
};

// Sample rooms with better 2D positioning
const waterFloorRooms: Room[] = [
  {
    id: 'water-room-1',
    name: 'Water Cycle',
    description: 'Learn about the natural water cycle and human impact',
    subtopic: 'Water Systems',
    content: waterConservationContent,
    quiz: waterQuiz,
    ecoTask: waterEcoTask,
    isCompleted: false,
    xpReward: 30,
    ecoPointsReward: 15,
    position: { x: 200, y: 200 }
  },
  {
    id: 'water-room-2',
    name: 'Conservation',
    description: 'Master practical water-saving methods',
    subtopic: 'Water Conservation',
    content: waterConservationContent,
    quiz: waterQuiz,
    ecoTask: waterEcoTask,
    isCompleted: false,
    xpReward: 35,
    ecoPointsReward: 20,
    position: { x: 500, y: 150 }
  },
  {
    id: 'water-room-3',
    name: 'Smart Tech',
    description: 'Explore technology and innovation in water management',
    subtopic: 'Water Technology',
    content: waterConservationContent,
    quiz: waterQuiz,
    ecoTask: waterEcoTask,
    isCompleted: false,
    xpReward: 40,
    ecoPointsReward: 25,
    position: { x: 800, y: 300 }
  }
];

const wasteFloorRooms: Room[] = [
  {
    id: 'waste-room-1',
    name: '3 R\'s',
    description: 'Master the fundamentals of waste management',
    subtopic: 'Waste Basics',
    content: wasteManagementContent,
    quiz: wasteQuiz,
    ecoTask: wasteEcoTask,
    isCompleted: false,
    xpReward: 40,
    ecoPointsReward: 20,
    position: { x: 150, y: 200 }
  },
  {
    id: 'waste-room-2',
    name: 'Composting',
    description: 'Learn to turn organic waste into valuable compost',
    subtopic: 'Composting',
    content: wasteManagementContent,
    quiz: wasteQuiz,
    ecoTask: wasteEcoTask,
    isCompleted: false,
    xpReward: 45,
    ecoPointsReward: 25,
    position: { x: 400, y: 100 }
  },
  {
    id: 'waste-room-3',
    name: 'Zero Waste',
    description: 'Explore strategies for minimizing waste in daily life',
    subtopic: 'Zero Waste',
    content: wasteManagementContent,
    quiz: wasteQuiz,
    ecoTask: wasteEcoTask,
    isCompleted: false,
    xpReward: 50,
    ecoPointsReward: 30,
    position: { x: 700, y: 200 }
  },
  {
    id: 'waste-room-4',
    name: 'Plastic Free',
    description: 'Discover sustainable alternatives to single-use plastics',
    subtopic: 'Plastic Reduction',
    content: wasteManagementContent,
    quiz: wasteQuiz,
    ecoTask: wasteEcoTask,
    isCompleted: false,
    xpReward: 55,
    ecoPointsReward: 35,
    position: { x: 950, y: 400 }
  }
];

// Sample bosses
const waterBoss: Boss = {
  id: 'water-boss',
  name: 'Aqua Guardian',
  description: 'Master of water conservation and sustainable water management',
  requiredXP: 200,
  challenge: waterBossChallenge,
  isDefeated: false,
  rewards: [
    {
      id: 'water-badge',
      type: 'badge',
      name: 'Aqua Guardian',
      value: 1,
      description: 'Master of water conservation'
    },
    {
      id: 'water-title',
      type: 'title',
      name: 'Water Warrior',
      value: 1,
      description: 'Champion of water conservation'
    }
  ]
};

const wasteBoss: Boss = {
  id: 'waste-boss',
  name: 'Waste Warrior',
  description: 'Expert in waste reduction and circular economy principles',
  requiredXP: 300,
  challenge: waterBossChallenge, // Reusing for now
  isDefeated: false,
  rewards: [
    {
      id: 'waste-badge',
      type: 'badge',
      name: 'Waste Warrior',
      value: 1,
      description: 'Master of waste management'
    },
    {
      id: 'waste-title',
      type: 'title',
      name: 'Eco Recycler',
      value: 1,
      description: 'Champion of waste reduction'
    }
  ]
};

// Sample floors
export const towerFloors: Floor[] = [
  {
    id: 1,
    name: 'Water Conservation Floor',
    theme: 'Water Conservation',
    description: 'Master the art of water conservation and sustainable water management',
    requiredLevel: 1,
    requiredXP: 0,
    isUnlocked: true,
    isCompleted: false,
    rooms: waterFloorRooms,
    boss: waterBoss,
    color: '#3b82f6'
  },
  {
    id: 2,
    name: 'Waste Management Floor',
    theme: 'Waste Management',
    description: 'Learn to reduce, reuse, and recycle for a sustainable future',
    requiredLevel: 3,
    requiredXP: 200,
    isUnlocked: false,
    isCompleted: false,
    rooms: wasteFloorRooms,
    boss: wasteBoss,
    color: '#10b981'
  },
  {
    id: 3,
    name: 'Biodiversity Floor',
    theme: 'Biodiversity',
    description: 'Protect and preserve Earth\'s incredible biodiversity',
    requiredLevel: 5,
    requiredXP: 500,
    isUnlocked: false,
    isCompleted: false,
    rooms: [], // Will be populated later
    boss: {
      id: 'biodiversity-boss',
      name: 'Nature Guardian',
      description: 'Protector of Earth\'s biodiversity',
      requiredXP: 400,
      challenge: waterBossChallenge,
      isDefeated: false,
      rewards: []
    },
    color: '#22c55e'
  },
  {
    id: 4,
    name: 'Renewable Energy Floor',
    theme: 'Renewable Energy',
    description: 'Harness clean energy for a sustainable future',
    requiredLevel: 7,
    requiredXP: 800,
    isUnlocked: false,
    isCompleted: false,
    rooms: [], // Will be populated later
    boss: {
      id: 'energy-boss',
      name: 'Energy Master',
      description: 'Master of renewable energy systems',
      requiredXP: 600,
      challenge: waterBossChallenge,
      isDefeated: false,
      rewards: []
    },
    color: '#f59e0b'
  }
];
