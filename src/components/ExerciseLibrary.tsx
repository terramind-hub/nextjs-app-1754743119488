'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Filter, 
  Heart, 
  Clock, 
  Target, 
  Dumbbell, 
  Activity,
  Zap,
  Star,
  Plus,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  EXERCISE_CATEGORIES, 
  MUSCLE_GROUPS, 
  DIFFICULTY_LEVELS, 
  SAMPLE_EXERCISES,
  getExercisesByCategory,
  getExercisesByMuscleGroup,
  getPopularExercises
} from '@/lib/fitness-data';

interface ExerciseLibraryProps {
  onSelectExercise?: (exercise: any) => void;
  selectedExercises?: string[];
  showAddButton?: boolean;
  compact?: boolean;
}

export default function ExerciseLibrary({ 
  onSelectExercise, 
  selectedExercises = [], 
  showAddButton = false,
  compact = false 
}: ExerciseLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Get popular exercises for featured section
  const popularExercises = useMemo(() => getPopularExercises(), []);

  // Filter exercises based on search and filters
  const filteredExercises = useMemo(() => {
    let exercises = SAMPLE_EXERCISES;

    // Apply search filter
    if (searchTerm) {
      exercises = exercises.filter(exercise =>
        exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.muscleGroups.some(group => 
          group.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      exercises = exercises.filter(exercise => exercise.category === selectedCategory);
    }

    // Apply muscle group filter
    if (selectedMuscleGroup !== 'all') {
      exercises = exercises.filter(exercise => 
        exercise.muscleGroups.includes(selectedMuscleGroup)
      );
    }

    // Apply difficulty filter
    if (selectedDifficulty !== 'all') {
      exercises = exercises.filter(exercise => exercise.difficulty === selectedDifficulty);
    }

    return exercises;
  }, [searchTerm, selectedCategory, selectedMuscleGroup, selectedDifficulty]);

  // Group exercises by category for display
  const exercisesByCategory = useMemo(() => {
    const grouped: Record<string, any[]> = {};
    filteredExercises.forEach(exercise => {
      if (!grouped[exercise.category]) {
        grouped[exercise.category] = [];
      }
      grouped[exercise.category].push(exercise);
    });
    return grouped;
  }, [filteredExercises]);

  const toggleFavorite = (exerciseId: string) => {
    setFavorites(prev => 
      prev.includes(exerciseId) 
        ? prev.filter(id => id !== exerciseId)
        : [...prev, exerciseId]
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedMuscleGroup('all');
    setSelectedDifficulty('all');
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'strength': return <Dumbbell className="h-4 w-4" />;
      case 'cardio': return <Heart className="h-4 w-4" />;
      case 'flexibility': return <Activity className="h-4 w-4" />;
      case 'sports': return <Target className="h-4 w-4" />;
      default: return <Zap className="h-4 w-4" />;
    }
  };

  const ExerciseCard = ({ exercise }: { exercise: any }) => {
    const isSelected = selectedExercises.includes(exercise.id);
    const isFavorite = favorites.includes(exercise.id);

    return (
      <Card 
        className={cn(
          "transition-all duration-200 hover:shadow-md cursor-pointer",
          isSelected && "ring-2 ring-primary",
          compact && "p-2"
        )}
        onClick={() => onSelectExercise?.(exercise)}
      >
        <CardHeader className={cn("pb-2", compact && "p-2 pb-1")}>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              {getCategoryIcon(exercise.category)}
              <CardTitle className={cn("text-base", compact && "text-sm")}>
                {exercise.name}
              </CardTitle>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(exercise.id);
                }}
              >
                <Heart 
                  className={cn(
                    "h-3 w-3",
                    isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
                  )} 
                />
              </Button>
              {showAddButton && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectExercise?.(exercise);
                  }}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className={cn("pt-0", compact && "p-2 pt-0")}>
          <p className={cn(
            "text-sm text-muted-foreground mb-3 line-clamp-2",
            compact && "text-xs mb-2"
          )}>
            {exercise.description}
          </p>
          
          <div className="flex flex-wrap gap-1 mb-2">
            <Badge 
              variant="secondary" 
              className={cn("text-xs", getDifficultyColor(exercise.difficulty))}
            >
              {exercise.difficulty}
            </Badge>
            {exercise.muscleGroups.slice(0, 2).map((group: string) => (
              <Badge key={group} variant="outline" className="text-xs">
                {group}
              </Badge>
            ))}
            {exercise.muscleGroups.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{exercise.muscleGroups.length - 2}
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-3">
              {exercise.duration && (
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{exercise.duration} min</span>
                </div>
              )}
              {exercise.equipment && exercise.equipment !== 'none' && (
                <div className="flex items-center gap-1">
                  <Target className="h-3 w-3" />
                  <span className="capitalize">{exercise.equipment}</span>
                </div>
              )}
            </div>
            {exercise.caloriesPerMinute && (
              <div className="flex items-center gap-1">
                <Zap className="h-3 w-3" />
                <span>{exercise.caloriesPerMinute} cal/min</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  if (compact) {
    return (
      <div className="space-y-4">
        {/* Compact Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search exercises..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Compact Exercise Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
          {filteredExercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search exercises by name, description, or muscle group..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
          >
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </div>

        {showFilters && (
          <Card className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {EXERCISE_CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        <div className="flex items-center gap-2">
                          {getCategoryIcon(category)}
                          <span className="capitalize">{category}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Muscle Group</label>
                <Select value={selectedMuscleGroup} onValueChange={setSelectedMuscleGroup}>
                  <SelectTrigger>
                    <SelectValue placeholder="All muscle groups" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Muscle Groups</SelectItem>
                    {MUSCLE_GROUPS.map((group) => (
                      <SelectItem key={group} value={group}>
                        <span className="capitalize">{group}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Difficulty</label>
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger>
                    <SelectValue placeholder="All difficulties" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Difficulties</SelectItem>
                    {DIFFICULTY_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        <span className="capitalize">{level}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <p className="text-sm text-muted-foreground">
                {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''} found
              </p>
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          </Card>
        )}
      </div>

      {/* Featured/Popular Exercises */}
      {!searchTerm && selectedCategory === 'all' && selectedMuscleGroup === 'all' && selectedDifficulty === 'all' && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Star className="h-5 w-5 text-yellow-500" />
            <h2 className="text-lg font-semibold">Popular Exercises</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularExercises.slice(0, 6).map((exercise) => (
              <ExerciseCard key={exercise.id} exercise={exercise} />
            ))}
          </div>
        </div>
      )}

      {/* Exercise Categories */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          {EXERCISE_CATEGORIES.map((category) => (
            <TabsTrigger key={category} value={category} className="capitalize">
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {Object.entries(exercisesByCategory).map(([category, exercises]) => (
            <div key={category}>
              <div className="flex items-center gap-2 mb-4">
                {getCategoryIcon(category)}
                <h3 className="text-lg font-semibold capitalize">{category}</h3>
                <Badge variant="secondary">{exercises.length}</Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {exercises.map((exercise) => (
                  <ExerciseCard key={exercise.id} exercise={exercise} />
                ))}
              </div>
            </div>
          ))}
        </TabsContent>

        {EXERCISE_CATEGORIES.map((category) => (
          <TabsContent key={category} value={category}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {getExercisesByCategory(category).map((exercise) => (
                <ExerciseCard key={exercise.id} exercise={exercise} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Empty State */}
      {filteredExercises.length === 0 && (
        <Card className="p-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-full bg-muted p-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">No exercises found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search terms or filters to find exercises.
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Clear all filters
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}