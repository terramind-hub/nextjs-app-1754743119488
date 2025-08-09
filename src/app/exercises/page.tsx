'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ExerciseLibrary } from '@/components/ExerciseLibrary';
import { WorkoutForm } from '@/components/WorkoutForm';
import { Search, Filter, Plus, Dumbbell, Activity, Heart, Zap, Target, Clock, Star, BookOpen, TrendingUp, Award, Users, Play, Info, X } from 'lucide-react';
import { cn, formatNumber, generateId } from '@/lib/utils';
import { 
  EXERCISE_CATEGORIES, 
  MUSCLE_GROUPS, 
  DIFFICULTY_LEVELS, 
  SAMPLE_EXERCISES, 
  SAMPLE_WORKOUT_TEMPLATES,
  getExercisesByCategory, 
  getExercisesByMuscleGroup, 
  getPopularExercises 
} from '@/lib/fitness-data';

interface Exercise {
  id: string;
  name: string;
  category: string;
  muscleGroups: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  equipment: string[];
  instructions: string[];
  tips: string[];
  caloriesPerMinute: number;
  duration?: number;
  sets?: number;
  reps?: number;
  weight?: number;
  distance?: number;
  isFavorite?: boolean;
}

interface WorkoutTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  exercises: Exercise[];
  targetMuscleGroups: string[];
  equipment: string[];
  caloriesEstimate: number;
}

export default function ExercisesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [activeTab, setActiveTab] = useState('exercises');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isCreateWorkoutOpen, setIsCreateWorkoutOpen] = useState(false);
  const [selectedExercisesForWorkout, setSelectedExercisesForWorkout] = useState<Exercise[]>([]);

  // Get popular exercises and workout templates
  const popularExercises = getPopularExercises();
  const workoutTemplates = SAMPLE_WORKOUT_TEMPLATES;

  // Get all unique equipment types
  const allEquipment = useMemo(() => {
    const equipment = new Set<string>();
    SAMPLE_EXERCISES.forEach(exercise => {
      exercise.equipment.forEach(eq => equipment.add(eq));
    });
    return Array.from(equipment).sort();
  }, []);

  // Filter exercises based on search and filters
  const filteredExercises = useMemo(() => {
    let exercises = SAMPLE_EXERCISES;

    // Apply search filter
    if (searchTerm) {
      exercises = exercises.filter(exercise =>
        exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.muscleGroups.some(mg => mg.toLowerCase().includes(searchTerm.toLowerCase())) ||
        exercise.category.toLowerCase().includes(searchTerm.toLowerCase())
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

    // Apply equipment filter
    if (selectedEquipment !== 'all') {
      exercises = exercises.filter(exercise => 
        exercise.equipment.includes(selectedEquipment)
      );
    }

    // Apply favorites filter
    if (showFavoritesOnly) {
      exercises = exercises.filter(exercise => favorites.includes(exercise.id));
    }

    return exercises;
  }, [searchTerm, selectedCategory, selectedMuscleGroup, selectedDifficulty, selectedEquipment, showFavoritesOnly, favorites]);

  // Filter workout templates
  const filteredTemplates = useMemo(() => {
    let templates = workoutTemplates;

    if (searchTerm) {
      templates = templates.filter(template =>
        template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        template.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      templates = templates.filter(template => template.category === selectedCategory);
    }

    if (selectedDifficulty !== 'all') {
      templates = templates.filter(template => template.difficulty === selectedDifficulty);
    }

    return templates;
  }, [searchTerm, selectedCategory, selectedDifficulty]);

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
    setSelectedEquipment('all');
    setShowFavoritesOnly(false);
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
      case 'strength': return Dumbbell;
      case 'cardio': return Heart;
      case 'flexibility': return Activity;
      case 'sports': return Target;
      case 'functional': return Zap;
      default: return Activity;
    }
  };

  const addToWorkout = (exercise: Exercise) => {
    if (!selectedExercisesForWorkout.find(e => e.id === exercise.id)) {
      setSelectedExercisesForWorkout(prev => [...prev, exercise]);
    }
  };

  const removeFromWorkout = (exerciseId: string) => {
    setSelectedExercisesForWorkout(prev => prev.filter(e => e.id !== exerciseId));
  };

  const handleWorkoutSubmit = (workoutData: any) => {
    console.log('Creating workout with exercises:', workoutData);
    setIsCreateWorkoutOpen(false);
    setSelectedExercisesForWorkout([]);
  };

  const ExerciseCard = ({ exercise }: { exercise: Exercise }) => {
    const CategoryIcon = getCategoryIcon(exercise.category);
    const isFavorite = favorites.includes(exercise.id);
    const isSelected = selectedExercisesForWorkout.find(e => e.id === exercise.id);

    return (
      <Card className={cn(
        "group hover:shadow-md transition-all duration-200 cursor-pointer",
        isSelected && "ring-2 ring-primary"
      )}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <CategoryIcon className="h-5 w-5 text-muted-foreground" />
              <CardTitle className="text-lg">{exercise.name}</CardTitle>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(exercise.id);
                }}
                className="h-8 w-8 p-0"
              >
                <Star className={cn(
                  "h-4 w-4",
                  isFavorite ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                )} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedExercise(exercise);
                }}
                className="h-8 w-8 p-0"
              >
                <Info className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap gap-1">
            <Badge variant="secondary" className={getDifficultyColor(exercise.difficulty)}>
              {exercise.difficulty}
            </Badge>
            <Badge variant="outline">{exercise.category}</Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1">
              {exercise.muscleGroups.slice(0, 3).map((muscle) => (
                <Badge key={muscle} variant="outline" className="text-xs">
                  {muscle}
                </Badge>
              ))}
              {exercise.muscleGroups.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{exercise.muscleGroups.length - 3} more
                </Badge>
              )}
            </div>
            
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{exercise.caloriesPerMinute} cal/min</span>
              </div>
              <div className="flex items-center gap-1">
                <Target className="h-4 w-4" />
                <span>{exercise.equipment.length} equipment</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedExercise(exercise);
                }}
                className="flex-1"
              >
                <Info className="h-4 w-4 mr-1" />
                Details
              </Button>
              <Button
                variant={isSelected ? "secondary" : "default"}
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  if (isSelected) {
                    removeFromWorkout(exercise.id);
                  } else {
                    addToWorkout(exercise);
                  }
                }}
                className="flex-1"
              >
                <Plus className="h-4 w-4 mr-1" />
                {isSelected ? 'Added' : 'Add'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const TemplateCard = ({ template }: { template: WorkoutTemplate }) => {
    const CategoryIcon = getCategoryIcon(template.category);

    return (
      <Card className="group hover:shadow-md transition-all duration-200">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <CategoryIcon className="h-5 w-5 text-muted-foreground" />
              <CardTitle className="text-lg">{template.name}</CardTitle>
            </div>
            <Badge variant="secondary" className={getDifficultyColor(template.difficulty)}>
              {template.difficulty}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {template.description}
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{template.duration} min</span>
                </div>
                <div className="flex items-center gap-1">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                  <span>{template.exercises.length} exercises</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="h-4 w-4 text-muted-foreground" />
                  <span>{template.caloriesEstimate} cal</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {template.targetMuscleGroups.slice(0, 3).map((muscle) => (
                <Badge key={muscle} variant="outline" className="text-xs">
                  {muscle}
                </Badge>
              ))}
              {template.targetMuscleGroups.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{template.targetMuscleGroups.length - 3} more
                </Badge>
              )}
            </div>

            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1">
                <BookOpen className="h-4 w-4 mr-1" />
                Preview
              </Button>
              <Button size="sm" className="flex-1">
                <Play className="h-4 w-4 mr-1" />
                Start Workout
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Exercise Library</h1>
          <p className="text-muted-foreground">
            Discover exercises and workout templates to reach your fitness goals
          </p>
        </div>
        <div className="flex items-center gap-2">
          {selectedExercisesForWorkout.length > 0 && (
            <Badge variant="secondary" className="px-3 py-1">
              {selectedExercisesForWorkout.length} selected
            </Badge>
          )}
          <Dialog open={isCreateWorkoutOpen} onOpenChange={setIsCreateWorkoutOpen}>
            <DialogTrigger asChild>
              <Button disabled={selectedExercisesForWorkout.length === 0}>
                <Plus className="h-4 w-4 mr-2" />
                Create Workout
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Workout</DialogTitle>
              </DialogHeader>
              <WorkoutForm
                initialExercises={selectedExercisesForWorkout}
                onSubmit={handleWorkoutSubmit}
                onCancel={() => setIsCreateWorkoutOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search exercises, muscle groups, or categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={clearFilters}
              className="sm:w-auto"
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {EXERCISE_CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedMuscleGroup} onValueChange={setSelectedMuscleGroup}>
              <SelectTrigger>
                <SelectValue placeholder="Muscle Group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Muscle Groups</SelectItem>
                {MUSCLE_GROUPS.map((muscle) => (
                  <SelectItem key={muscle} value={muscle}>
                    {muscle}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger>
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                {DIFFICULTY_LEVELS.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedEquipment} onValueChange={setSelectedEquipment}>
              <SelectTrigger>
                <SelectValue placeholder="Equipment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Equipment</SelectItem>
                {allEquipment.map((equipment) => (
                  <SelectItem key={equipment} value={equipment}>
                    {equipment}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant={showFavoritesOnly ? "default" : "outline"}
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className="w-full"
            >
              <Star className={cn(
                "h-4 w-4 mr-2",
                showFavoritesOnly && "fill-current"
              )} />
              Favorites
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="exercises">
            Exercises ({formatNumber(filteredExercises.length)})
          </TabsTrigger>
          <TabsTrigger value="templates">
            Workout Templates ({formatNumber(filteredTemplates.length)})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="exercises" className="space-y-6">
          {/* Popular Exercises */}
          {!searchTerm && selectedCategory === 'all' && selectedMuscleGroup === 'all' && 
           selectedDifficulty === 'all' && selectedEquipment === 'all' && !showFavoritesOnly && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Popular Exercises</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {popularExercises.slice(0, 8).map((exercise) => (
                  <ExerciseCard key={exercise.id} exercise={exercise} />
                ))}
              </div>
            </div>
          )}

          {/* All Exercises */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                {searchTerm || selectedCategory !== 'all' || selectedMuscleGroup !== 'all' || 
                 selectedDifficulty !== 'all' || selectedEquipment !== 'all' || showFavoritesOnly
                  ? 'Filtered Results' 
                  : 'All Exercises'
                }
              </h2>
              <div className="text-sm text-muted-foreground">
                {formatNumber(filteredExercises.length)} exercises found
              </div>
            </div>

            {filteredExercises.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Search className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No exercises found</h3>
                  <p className="text-muted-foreground text-center mb-4">
                    Try adjusting your search terms or filters to find exercises.
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear all filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredExercises.map((exercise) => (
                  <ExerciseCard key={exercise.id} exercise={exercise} />
                ))}
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Workout Templates</h2>
              <div className="text-sm text-muted-foreground">
                {formatNumber(filteredTemplates.length)} templates found
              </div>
            </div>

            {filteredTemplates.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No templates found</h3>
                  <p className="text-muted-foreground text-center mb-4">
                    Try adjusting your search terms or filters to find workout templates.
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear all filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTemplates.map((template) => (
                  <TemplateCard key={template.id} template={template} />
                ))}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Exercise Details Modal */}
      <Dialog open={!!selectedExercise} onOpenChange={() => setSelectedExercise(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedExercise && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <DialogTitle className="text-2xl">{selectedExercise.name}</DialogTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleFavorite(selectedExercise.id)}
                  >
                    <Star className={cn(
                      "h-5 w-5",
                      favorites.includes(selectedExercise.id) 
                        ? "fill-yellow-400 text-yellow-400" 
                        : "text-muted-foreground"
                    )} />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className={getDifficultyColor(selectedExercise.difficulty)}>
                    {selectedExercise.difficulty}
                  </Badge>
                  <Badge variant="outline">{selectedExercise.category}</Badge>
                  <Badge variant="outline">{selectedExercise.caloriesPerMinute} cal/min</Badge>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                {/* Muscle Groups */}
                <div>
                  <h3 className="font-semibold mb-2">Target Muscle Groups</h3>
                  <div className="flex flex-wrap gap-1">
                    {selectedExercise.muscleGroups.map((muscle) => (
                      <Badge key={muscle} variant="outline">
                        {muscle}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Equipment */}
                <div>
                  <h3 className="font-semibold mb-2">Required Equipment</h3>
                  <div className="flex flex-wrap gap-1">
                    {selectedExercise.equipment.map((equipment) => (
                      <Badge key={equipment} variant="outline">
                        {equipment}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Instructions */}
                <div>
                  <h3 className="font-semibold mb-2">Instructions</h3>
                  <ol className="list-decimal list-inside space-y-2">
                    {selectedExercise.instructions.map((instruction, index) => (
                      <li key={index} className="text-sm">
                        {instruction}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Tips */}
                {selectedExercise.tips.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Tips</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {selectedExercise.tips.map((tip, index) => (
                        <li key={index} className="text-sm text-muted-foreground">
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t">
                  <Button
                    onClick={() => {
                      addToWorkout(selectedExercise);
                      setSelectedExercise(null);
                    }}
                    className="flex-1"
                    disabled={selectedExercisesForWorkout.find(e => e.id === selectedExercise.id) !== undefined}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    {selectedExercisesForWorkout.find(e => e.id === selectedExercise.id) ? 'Added to Workout' : 'Add to Workout'}
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedExercise(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}