import { generateId } from './utils';

// Exercise categories and types
export const EXERCISE_CATEGORIES = {
  CARDIO: 'cardio',
  STRENGTH: 'strength',
  FLEXIBILITY: 'flexibility',
  SPORTS: 'sports',
  FUNCTIONAL: 'functional'
} as const;

export const MUSCLE_GROUPS = {
  CHEST: 'chest',
  BACK: 'back',
  SHOULDERS: 'shoulders',
  ARMS: 'arms',
  LEGS: 'legs',
  CORE: 'core',
  FULL_BODY: 'full_body'
} as const;

export const DIFFICULTY_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced'
} as const;

// Sample exercise data
export const SAMPLE_EXERCISES = [
  // Cardio exercises
  {
    id: 'ex_1',
    name: 'Running',
    category: EXERCISE_CATEGORIES.CARDIO,
    muscleGroups: [MUSCLE_GROUPS.LEGS, MUSCLE_GROUPS.CORE],
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    description: 'Outdoor or treadmill running for cardiovascular fitness',
    instructions: [
      'Start with a 5-minute warm-up walk',
      'Gradually increase pace to comfortable running speed',
      'Maintain steady breathing rhythm',
      'Cool down with 5-minute walk'
    ],
    equipment: [],
    caloriesPerMinute: 10
  },
  {
    id: 'ex_2',
    name: 'Cycling',
    category: EXERCISE_CATEGORIES.CARDIO,
    muscleGroups: [MUSCLE_GROUPS.LEGS],
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    description: 'Indoor or outdoor cycling for endurance',
    instructions: [
      'Adjust bike seat to proper height',
      'Start with moderate resistance',
      'Maintain steady cadence',
      'Keep core engaged'
    ],
    equipment: ['bike'],
    caloriesPerMinute: 8
  },
  {
    id: 'ex_3',
    name: 'Jump Rope',
    category: EXERCISE_CATEGORIES.CARDIO,
    muscleGroups: [MUSCLE_GROUPS.LEGS, MUSCLE_GROUPS.ARMS, MUSCLE_GROUPS.CORE],
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    description: 'High-intensity cardio with coordination benefits',
    instructions: [
      'Hold rope handles at hip level',
      'Jump on balls of feet',
      'Keep elbows close to body',
      'Land softly with slight knee bend'
    ],
    equipment: ['jump_rope'],
    caloriesPerMinute: 12
  },
  
  // Strength exercises
  {
    id: 'ex_4',
    name: 'Push-ups',
    category: EXERCISE_CATEGORIES.STRENGTH,
    muscleGroups: [MUSCLE_GROUPS.CHEST, MUSCLE_GROUPS.ARMS, MUSCLE_GROUPS.CORE],
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    description: 'Classic bodyweight exercise for upper body strength',
    instructions: [
      'Start in plank position',
      'Lower body until chest nearly touches floor',
      'Push back up to starting position',
      'Keep core tight throughout movement'
    ],
    equipment: [],
    caloriesPerMinute: 6
  },
  {
    id: 'ex_5',
    name: 'Squats',
    category: EXERCISE_CATEGORIES.STRENGTH,
    muscleGroups: [MUSCLE_GROUPS.LEGS, MUSCLE_GROUPS.CORE],
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    description: 'Fundamental lower body strength exercise',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower hips back and down as if sitting',
      'Keep chest up and knees behind toes',
      'Return to standing position'
    ],
    equipment: [],
    caloriesPerMinute: 5
  },
  {
    id: 'ex_6',
    name: 'Deadlifts',
    category: EXERCISE_CATEGORIES.STRENGTH,
    muscleGroups: [MUSCLE_GROUPS.BACK, MUSCLE_GROUPS.LEGS, MUSCLE_GROUPS.CORE],
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    description: 'Compound movement for posterior chain strength',
    instructions: [
      'Stand with feet hip-width apart',
      'Hinge at hips and lower weight',
      'Keep back straight and chest up',
      'Drive through heels to return to standing'
    ],
    equipment: ['barbell', 'dumbbells'],
    caloriesPerMinute: 7
  },
  {
    id: 'ex_7',
    name: 'Pull-ups',
    category: EXERCISE_CATEGORIES.STRENGTH,
    muscleGroups: [MUSCLE_GROUPS.BACK, MUSCLE_GROUPS.ARMS],
    difficulty: DIFFICULTY_LEVELS.ADVANCED,
    description: 'Upper body pulling exercise for back and arm strength',
    instructions: [
      'Hang from pull-up bar with overhand grip',
      'Pull body up until chin clears bar',
      'Lower with control to full arm extension',
      'Avoid swinging or kipping'
    ],
    equipment: ['pull_up_bar'],
    caloriesPerMinute: 8
  },
  
  // Flexibility exercises
  {
    id: 'ex_8',
    name: 'Yoga Flow',
    category: EXERCISE_CATEGORIES.FLEXIBILITY,
    muscleGroups: [MUSCLE_GROUPS.FULL_BODY],
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    description: 'Dynamic stretching sequence for flexibility and mindfulness',
    instructions: [
      'Begin in mountain pose',
      'Flow through sun salutation sequence',
      'Hold each pose for 30 seconds',
      'Focus on breath and alignment'
    ],
    equipment: ['yoga_mat'],
    caloriesPerMinute: 3
  },
  {
    id: 'ex_9',
    name: 'Static Stretching',
    category: EXERCISE_CATEGORIES.FLEXIBILITY,
    muscleGroups: [MUSCLE_GROUPS.FULL_BODY],
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    description: 'Gentle stretching routine for improved flexibility',
    instructions: [
      'Hold each stretch for 30-60 seconds',
      'Breathe deeply and relax into stretch',
      'Never force or bounce',
      'Target all major muscle groups'
    ],
    equipment: [],
    caloriesPerMinute: 2
  }
];

// Sample workout templates
export const SAMPLE_WORKOUT_TEMPLATES = [
  {
    id: 'wt_1',
    name: 'Full Body Strength',
    description: 'Complete strength training workout targeting all major muscle groups',
    category: EXERCISE_CATEGORIES.STRENGTH,
    duration: 45,
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    exercises: [
      { exerciseId: 'ex_4', sets: 3, reps: 12, restSeconds: 60 },
      { exerciseId: 'ex_5', sets: 3, reps: 15, restSeconds: 60 },
      { exerciseId: 'ex_6', sets: 3, reps: 10, restSeconds: 90 },
      { exerciseId: 'ex_7', sets: 3, reps: 8, restSeconds: 90 }
    ]
  },
  {
    id: 'wt_2',
    name: 'Cardio Blast',
    description: 'High-intensity cardio workout for fat burning',
    category: EXERCISE_CATEGORIES.CARDIO,
    duration: 30,
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    exercises: [
      { exerciseId: 'ex_3', sets: 5, duration: 60, restSeconds: 30 },
      { exerciseId: 'ex_1', sets: 1, duration: 900, restSeconds: 0 },
      { exerciseId: 'ex_3', sets: 3, duration: 30, restSeconds: 30 }
    ]
  },
  {
    id: 'wt_3',
    name: 'Flexibility & Recovery',
    description: 'Gentle stretching and mobility routine',
    category: EXERCISE_CATEGORIES.FLEXIBILITY,
    duration: 20,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    exercises: [
      { exerciseId: 'ex_8', sets: 1, duration: 900, restSeconds: 0 },
      { exerciseId: 'ex_9', sets: 1, duration: 300, restSeconds: 0 }
    ]
  }
];

// Sample user data
export const SAMPLE_USER_DATA = {
  profile: {
    name: 'John Doe',
    age: 28,
    height: 175, // cm
    weight: 75, // kg
    activityLevel: 'moderate',
    fitnessGoals: ['weight_loss', 'muscle_gain', 'endurance']
  },
  preferences: {
    units: 'metric',
    workoutReminders: true,
    progressTracking: true,
    socialSharing: false
  }
};

// Sample fitness goals
export const SAMPLE_GOALS = [
  {
    id: 'goal_1',
    title: 'Lose 5kg',
    description: 'Reach target weight of 70kg',
    type: 'weight_loss',
    target: 70,
    current: 75,
    unit: 'kg',
    deadline: new Date('2024-06-01'),
    createdAt: new Date('2024-01-01'),
    isActive: true
  },
  {
    id: 'goal_2',
    title: 'Run 5K',
    description: 'Complete a 5K run without stopping',
    type: 'endurance',
    target: 5000,
    current: 3000,
    unit: 'meters',
    deadline: new Date('2024-04-01'),
    createdAt: new Date('2024-01-15'),
    isActive: true
  },
  {
    id: 'goal_3',
    title: 'Workout Consistency',
    description: 'Exercise 4 times per week',
    type: 'frequency',
    target: 4,
    current: 2,
    unit: 'workouts/week',
    deadline: new Date('2024-12-31'),
    createdAt: new Date('2024-01-01'),
    isActive: true
  }
];

// Sample workout history
export const SAMPLE_WORKOUT_HISTORY = [
  {
    id: generateId(),
    templateId: 'wt_1',
    name: 'Full Body Strength',
    date: new Date('2024-01-15'),
    duration: 48,
    caloriesBurned: 320,
    exercises: [
      {
        exerciseId: 'ex_4',
        name: 'Push-ups',
        sets: [
          { reps: 12, weight: 0, completed: true },
          { reps: 10, weight: 0, completed: true },
          { reps: 8, weight: 0, completed: true }
        ]
      },
      {
        exerciseId: 'ex_5',
        name: 'Squats',
        sets: [
          { reps: 15, weight: 0, completed: true },
          { reps: 15, weight: 0, completed: true },
          { reps: 12, weight: 0, completed: true }
        ]
      }
    ],
    notes: 'Great workout! Felt strong today.',
    completed: true
  },
  {
    id: generateId(),
    templateId: 'wt_2',
    name: 'Cardio Blast',
    date: new Date('2024-01-13'),
    duration: 32,
    caloriesBurned: 280,
    exercises: [
      {
        exerciseId: 'ex_3',
        name: 'Jump Rope',
        sets: [
          { duration: 60, completed: true },
          { duration: 60, completed: true },
          { duration: 45, completed: true }
        ]
      },
      {
        exerciseId: 'ex_1',
        name: 'Running',
        sets: [
          { duration: 900, distance: 2500, completed: true }
        ]
      }
    ],
    notes: 'Cardio was challenging but felt good.',
    completed: true
  }
];

// Sample progress data
export const SAMPLE_PROGRESS_DATA = {
  weight: [
    { date: new Date('2024-01-01'), value: 77 },
    { date: new Date('2024-01-08'), value: 76.5 },
    { date: new Date('2024-01-15'), value: 75.8 },
    { date: new Date('2024-01-22'), value: 75.2 }
  ],
  workoutsPerWeek: [
    { week: '2024-W01', value: 3 },
    { week: '2024-W02', value: 4 },
    { week: '2024-W03', value: 2 },
    { week: '2024-W04', value: 4 }
  ],
  totalCaloriesBurned: [
    { date: new Date('2024-01-01'), value: 0 },
    { date: new Date('2024-01-08'), value: 1200 },
    { date: new Date('2024-01-15'), value: 2400 },
    { date: new Date('2024-01-22'), value: 3600 }
  ]
};

// Utility functions for fitness data
export const getFitnessMetrics = () => {
  const today = new Date();
  const thisWeek = getWeekWorkouts(today);
  const thisMonth = getMonthWorkouts(today);
  
  return {
    totalWorkouts: SAMPLE_WORKOUT_HISTORY.length,
    weeklyWorkouts: thisWeek.length,
    monthlyWorkouts: thisMonth.length,
    totalCalories: SAMPLE_WORKOUT_HISTORY.reduce((sum, workout) => sum + workout.caloriesBurned, 0),
    averageWorkoutDuration: Math.round(
      SAMPLE_WORKOUT_HISTORY.reduce((sum, workout) => sum + workout.duration, 0) / SAMPLE_WORKOUT_HISTORY.length
    ),
    currentWeight: SAMPLE_PROGRESS_DATA.weight[SAMPLE_PROGRESS_DATA.weight.length - 1]?.value || 0,
    activeGoals: SAMPLE_GOALS.filter(goal => goal.isActive).length
  };
};

export const getWeekWorkouts = (date: Date) => {
  const startOfWeek = new Date(date);
  startOfWeek.setDate(date.getDate() - date.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);
  
  return SAMPLE_WORKOUT_HISTORY.filter(workout => 
    workout.date >= startOfWeek && workout.date <= endOfWeek
  );
};

export const getMonthWorkouts = (date: Date) => {
  const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
  const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  
  return SAMPLE_WORKOUT_HISTORY.filter(workout => 
    workout.date >= startOfMonth && workout.date <= endOfMonth
  );
};

export const getExercisesByCategory = (category: string) => {
  return SAMPLE_EXERCISES.filter(exercise => exercise.category === category);
};

export const getExercisesByMuscleGroup = (muscleGroup: string) => {
  return SAMPLE_EXERCISES.filter(exercise => 
    exercise.muscleGroups.includes(muscleGroup as any)
  );
};

export const getWorkoutTemplatesByDifficulty = (difficulty: string) => {
  return SAMPLE_WORKOUT_TEMPLATES.filter(template => template.difficulty === difficulty);
};

export const calculateGoalProgress = (goal: any) => {
  if (goal.type === 'weight_loss') {
    const totalChange = Math.abs(goal.target - goal.current);
    const initialValue = goal.current;
    const progress = Math.abs(initialValue - goal.current) / totalChange;
    return Math.min(progress * 100, 100);
  }
  
  return (goal.current / goal.target) * 100;
};

export const getRecentWorkouts = (limit: number = 5) => {
  return SAMPLE_WORKOUT_HISTORY
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, limit);
};

export const getPopularExercises = (limit: number = 5) => {
  const exerciseFrequency = new Map();
  
  SAMPLE_WORKOUT_HISTORY.forEach(workout => {
    workout.exercises.forEach(exercise => {
      const count = exerciseFrequency.get(exercise.exerciseId) || 0;
      exerciseFrequency.set(exercise.exerciseId, count + 1);
    });
  });
  
  return Array.from(exerciseFrequency.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([exerciseId]) => SAMPLE_EXERCISES.find(ex => ex.id === exerciseId))
    .filter(Boolean);
};