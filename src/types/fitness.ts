// Core fitness tracking types and interfaces

// User and Profile Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  height?: number; // in cm
  weight?: number; // in kg
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  fitnessGoals: string[];
  preferences: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  units: 'metric' | 'imperial';
  theme: 'light' | 'dark' | 'system';
  notifications: NotificationSettings;
  privacy: PrivacySettings;
}

export interface NotificationSettings {
  workoutReminders: boolean;
  goalDeadlines: boolean;
  achievements: boolean;
  weeklyReports: boolean;
  email: boolean;
  push: boolean;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'friends' | 'private';
  shareWorkouts: boolean;
  shareProgress: boolean;
  shareGoals: boolean;
}

// Exercise and Workout Types
export interface Exercise {
  id: string;
  name: string;
  description: string;
  category: ExerciseCategory;
  muscleGroups: MuscleGroup[];
  equipment: Equipment[];
  difficulty: DifficultyLevel;
  instructions: string[];
  tips?: string[];
  imageUrl?: string;
  videoUrl?: string;
  duration?: number; // in minutes for cardio
  calories?: number; // estimated calories per minute/rep
  isFavorite?: boolean;
  isPopular?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkoutExercise {
  exerciseId: string;
  exercise?: Exercise; // populated exercise data
  sets?: ExerciseSet[];
  duration?: number; // in minutes for cardio
  distance?: number; // in km for cardio
  calories?: number;
  notes?: string;
  restTime?: number; // in seconds
  order: number;
}

export interface ExerciseSet {
  id: string;
  reps?: number;
  weight?: number; // in kg
  duration?: number; // in seconds for time-based exercises
  distance?: number; // in meters for distance-based exercises
  restTime?: number; // in seconds
  completed: boolean;
  notes?: string;
}

export interface Workout {
  id: string;
  userId: string;
  name: string;
  description?: string;
  category: WorkoutCategory;
  difficulty: DifficultyLevel;
  exercises: WorkoutExercise[];
  duration: number; // in minutes
  calories: number;
  date: Date;
  startTime?: Date;
  endTime?: Date;
  notes?: string;
  rating?: number; // 1-5 stars
  isTemplate: boolean;
  templateId?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkoutTemplate {
  id: string;
  name: string;
  description: string;
  category: WorkoutCategory;
  difficulty: DifficultyLevel;
  exercises: WorkoutExercise[];
  estimatedDuration: number; // in minutes
  estimatedCalories: number;
  tags: string[];
  isPublic: boolean;
  createdBy: string;
  usageCount: number;
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}

// Goal and Progress Types
export interface Goal {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: GoalCategory;
  type: GoalType;
  targetValue: number;
  currentValue: number;
  unit: string;
  priority: GoalPriority;
  status: GoalStatus;
  startDate: Date;
  targetDate: Date;
  completedDate?: Date;
  milestones: Milestone[];
  isPublic: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Milestone {
  id: string;
  title: string;
  description?: string;
  targetValue: number;
  completed: boolean;
  completedDate?: Date;
  order: number;
}

export interface ProgressEntry {
  id: string;
  userId: string;
  type: ProgressType;
  value: number;
  unit: string;
  date: Date;
  notes?: string;
  goalId?: string;
  workoutId?: string;
  createdAt: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  type: AchievementType;
  requirement: number;
  unit?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
  unlockedAt?: Date;
  progress?: number;
}

// Metrics and Analytics Types
export interface FitnessMetrics {
  totalWorkouts: number;
  totalDuration: number; // in minutes
  totalCalories: number;
  averageWorkoutDuration: number;
  averageCaloriesPerWorkout: number;
  workoutsThisWeek: number;
  workoutsThisMonth: number;
  currentStreak: number;
  longestStreak: number;
  favoriteExercise?: string;
  mostActiveDay: string;
  totalDistance?: number; // in km
  averagePace?: number; // in min/km
  personalRecords: PersonalRecord[];
}

export interface PersonalRecord {
  id: string;
  exerciseId: string;
  exerciseName: string;
  type: 'weight' | 'reps' | 'duration' | 'distance';
  value: number;
  unit: string;
  date: Date;
  workoutId: string;
}

export interface ProgressData {
  date: Date;
  weight?: number;
  bodyFat?: number;
  muscleMass?: number;
  workouts: number;
  duration: number;
  calories: number;
  steps?: number;
  sleep?: number; // in hours
  mood?: number; // 1-5 scale
  energy?: number; // 1-5 scale
}

// Enum Types
export type ExerciseCategory = 
  | 'strength'
  | 'cardio'
  | 'flexibility'
  | 'balance'
  | 'sports'
  | 'functional'
  | 'rehabilitation'
  | 'yoga'
  | 'pilates'
  | 'martial_arts';

export type MuscleGroup = 
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'obliques'
  | 'lower_back'
  | 'glutes'
  | 'quadriceps'
  | 'hamstrings'
  | 'calves'
  | 'full_body'
  | 'core'
  | 'upper_body'
  | 'lower_body';

export type Equipment = 
  | 'bodyweight'
  | 'dumbbells'
  | 'barbell'
  | 'kettlebell'
  | 'resistance_bands'
  | 'pull_up_bar'
  | 'bench'
  | 'cable_machine'
  | 'smith_machine'
  | 'treadmill'
  | 'stationary_bike'
  | 'elliptical'
  | 'rowing_machine'
  | 'yoga_mat'
  | 'foam_roller'
  | 'medicine_ball'
  | 'stability_ball'
  | 'suspension_trainer'
  | 'battle_ropes'
  | 'plyo_box';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export type WorkoutCategory = 
  | 'strength_training'
  | 'cardio'
  | 'hiit'
  | 'yoga'
  | 'pilates'
  | 'stretching'
  | 'sports'
  | 'functional'
  | 'rehabilitation'
  | 'full_body'
  | 'upper_body'
  | 'lower_body'
  | 'core'
  | 'custom';

export type GoalCategory = 
  | 'weight_loss'
  | 'weight_gain'
  | 'muscle_gain'
  | 'strength'
  | 'endurance'
  | 'flexibility'
  | 'general_fitness'
  | 'sport_specific'
  | 'rehabilitation'
  | 'habit_building';

export type GoalType = 
  | 'target'
  | 'milestone'
  | 'habit'
  | 'challenge'
  | 'maintenance';

export type GoalPriority = 'low' | 'medium' | 'high' | 'critical';

export type GoalStatus = 
  | 'not_started'
  | 'in_progress'
  | 'completed'
  | 'paused'
  | 'cancelled'
  | 'overdue';

export type ProgressType = 
  | 'weight'
  | 'body_fat'
  | 'muscle_mass'
  | 'measurements'
  | 'performance'
  | 'endurance'
  | 'strength'
  | 'flexibility'
  | 'mood'
  | 'energy'
  | 'sleep'
  | 'steps'
  | 'calories'
  | 'distance'
  | 'duration';

export type AchievementCategory = 
  | 'workouts'
  | 'consistency'
  | 'strength'
  | 'endurance'
  | 'weight_loss'
  | 'muscle_gain'
  | 'goals'
  | 'milestones'
  | 'social'
  | 'special';

export type AchievementType = 
  | 'count'
  | 'streak'
  | 'milestone'
  | 'improvement'
  | 'consistency'
  | 'challenge';

// Form and UI Types
export interface WorkoutFormData {
  name: string;
  description?: string;
  category: WorkoutCategory;
  difficulty: DifficultyLevel;
  exercises: WorkoutExercise[];
  tags: string[];
  isTemplate: boolean;
  notes?: string;
}

export interface GoalFormData {
  title: string;
  description: string;
  category: GoalCategory;
  type: GoalType;
  targetValue: number;
  unit: string;
  priority: GoalPriority;
  targetDate: Date;
  milestones: Omit<Milestone, 'id' | 'completed' | 'completedDate'>[];
  tags: string[];
  isPublic: boolean;
}

export interface FilterOptions {
  categories?: string[];
  muscleGroups?: string[];
  equipment?: string[];
  difficulty?: DifficultyLevel[];
  duration?: {
    min?: number;
    max?: number;
  };
  calories?: {
    min?: number;
    max?: number;
  };
  dateRange?: {
    start: Date;
    end: Date;
  };
  tags?: string[];
  search?: string;
}

export interface SortOptions {
  field: string;
  direction: 'asc' | 'desc';
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Chart and Visualization Types
export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
  color?: string;
}

export interface ChartConfig {
  type: 'line' | 'bar' | 'area' | 'pie' | 'doughnut';
  title: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  showGrid?: boolean;
  showLegend?: boolean;
  colors?: string[];
  height?: number;
}

// Utility Types
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

// Component Props Types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface MetricCardProps extends BaseComponentProps {
  title: string;
  value: string | number;
  unit?: string;
  icon?: React.ComponentType<any>;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: string;
  onClick?: () => void;
}

export interface ProgressChartProps extends BaseComponentProps {
  data: ChartDataPoint[];
  config: ChartConfig;
  timeRange?: '7d' | '30d' | '90d' | '1y' | 'all';
  onTimeRangeChange?: (range: string) => void;
}

export interface WorkoutFormProps extends BaseComponentProps {
  initialData?: Partial<WorkoutFormData>;
  onSubmit: (data: WorkoutFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

export interface ExerciseLibraryProps extends BaseComponentProps {
  onExerciseSelect?: (exercise: Exercise) => void;
  selectedExercises?: string[];
  showFavorites?: boolean;
  filters?: FilterOptions;
  onFiltersChange?: (filters: FilterOptions) => void;
}

export interface GoalTrackerProps extends BaseComponentProps {
  goals?: Goal[];
  onGoalCreate?: (goal: GoalFormData) => void;
  onGoalUpdate?: (id: string, goal: Partial<Goal>) => void;
  onGoalDelete?: (id: string) => void;
  showCompleted?: boolean;
}