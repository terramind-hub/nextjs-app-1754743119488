'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { WorkoutForm } from '@/components/WorkoutForm';
import { Search, Filter, Plus, Calendar, Clock, Target, Dumbbell, Activity, Zap, Heart, Edit, Trash2, Copy, Play, MoreVertical, TrendingUp, Award } from 'lucide-react';
import { cn, formatDate, formatDuration, formatNumber, getRelativeTime, generateId } from '@/lib/utils';
import { SAMPLE_WORKOUT_HISTORY, SAMPLE_WORKOUT_TEMPLATES, getRecentWorkouts, EXERCISE_CATEGORIES, DIFFICULTY_LEVELS } from '@/lib/fitness-data';

interface Workout {
  id: string;
  name: string;
  date: string;
  duration: number;
  exercises: Array<{
    id: string;
    name: string;
    category: string;
    sets?: number;
    reps?: number;
    weight?: number;
    duration?: number;
    distance?: number;
    calories?: number;
  }>;
  totalCalories: number;
  notes?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
}

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState<Workout[]>(SAMPLE_WORKOUT_HISTORY);
  const [templates] = useState(SAMPLE_WORKOUT_TEMPLATES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'duration' | 'calories'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showWorkoutForm, setShowWorkoutForm] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);
  const [activeTab, setActiveTab] = useState('workouts');

  // Filter and sort workouts
  const filteredAndSortedWorkouts = useMemo(() => {
    let filtered = workouts.filter(workout => {
      const matchesSearch = workout.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           workout.exercises.some(ex => ex.name.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || 
                             workout.exercises.some(ex => ex.category === selectedCategory);
      const matchesDifficulty = selectedDifficulty === 'all' || workout.difficulty === selectedDifficulty;
      
      return matchesSearch && matchesCategory && matchesDifficulty;
    });

    // Sort workouts
    filtered.sort((a, b) => {
      let aValue: number, bValue: number;
      
      switch (sortBy) {
        case 'date':
          aValue = new Date(a.date).getTime();
          bValue = new Date(b.date).getTime();
          break;
        case 'duration':
          aValue = a.duration;
          bValue = b.duration;
          break;
        case 'calories':
          aValue = a.totalCalories;
          bValue = b.totalCalories;
          break;
        default:
          return 0;
      }
      
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });

    return filtered;
  }, [workouts, searchTerm, selectedCategory, selectedDifficulty, sortBy, sortOrder]);

  // Filter templates
  const filteredTemplates = useMemo(() => {
    return templates.filter(template => {
      const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDifficulty = selectedDifficulty === 'all' || template.difficulty === selectedDifficulty;
      return matchesSearch && matchesDifficulty;
    });
  }, [templates, searchTerm, selectedDifficulty]);

  const handleWorkoutSubmit = (workoutData: any) => {
    if (editingWorkout) {
      // Update existing workout
      setWorkouts(prev => prev.map(w => 
        w.id === editingWorkout.id 
          ? { ...workoutData, id: editingWorkout.id }
          : w
      ));
      setEditingWorkout(null);
    } else {
      // Add new workout
      const newWorkout: Workout = {
        ...workoutData,
        id: generateId(),
        date: new Date().toISOString(),
      };
      setWorkouts(prev => [newWorkout, ...prev]);
    }
    setShowWorkoutForm(false);
  };

  const handleEditWorkout = (workout: Workout) => {
    setEditingWorkout(workout);
    setShowWorkoutForm(true);
  };

  const handleDeleteWorkout = (workoutId: string) => {
    setWorkouts(prev => prev.filter(w => w.id !== workoutId));
  };

  const handleDuplicateWorkout = (workout: Workout) => {
    const duplicated: Workout = {
      ...workout,
      id: generateId(),
      name: `${workout.name} (Copy)`,
      date: new Date().toISOString(),
    };
    setWorkouts(prev => [duplicated, ...prev]);
  };

  const handleUseTemplate = (template: any) => {
    const newWorkout: Workout = {
      id: generateId(),
      name: template.name,
      date: new Date().toISOString(),
      duration: template.estimatedDuration,
      exercises: template.exercises,
      totalCalories: template.estimatedCalories,
      difficulty: template.difficulty,
      tags: template.tags || [],
      notes: template.description,
    };
    setWorkouts(prev => [newWorkout, ...prev]);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setSortBy('date');
    setSortOrder('desc');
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
      default: return Activity;
    }
  };

  // Calculate workout stats
  const workoutStats = useMemo(() => {
    const total = workouts.length;
    const thisWeek = workouts.filter(w => {
      const workoutDate = new Date(w.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return workoutDate >= weekAgo;
    }).length;
    
    const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
    const totalCalories = workouts.reduce((sum, w) => sum + w.totalCalories, 0);
    const avgDuration = total > 0 ? totalDuration / total : 0;

    return {
      total,
      thisWeek,
      totalDuration,
      totalCalories,
      avgDuration,
    };
  }, [workouts]);

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Workouts</h1>
          <p className="text-muted-foreground">Track and manage your workout sessions</p>
        </div>
        <Dialog open={showWorkoutForm} onOpenChange={setShowWorkoutForm}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingWorkout(null)}>
              <Plus className="h-4 w-4 mr-2" />
              New Workout
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingWorkout ? 'Edit Workout' : 'Create New Workout'}
              </DialogTitle>
            </DialogHeader>
            <WorkoutForm
              initialData={editingWorkout}
              onSubmit={handleWorkoutSubmit}
              onCancel={() => {
                setShowWorkoutForm(false);
                setEditingWorkout(null);
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Workouts</p>
                <p className="text-2xl font-bold">{workoutStats.total}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">This Week</p>
                <p className="text-2xl font-bold">{workoutStats.thisWeek}</p>
              </div>
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Time</p>
                <p className="text-2xl font-bold">{formatDuration(workoutStats.totalDuration)}</p>
              </div>
              <Clock className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Calories Burned</p>
                <p className="text-2xl font-bold">{formatNumber(workoutStats.totalCalories)}</p>
              </div>
              <Zap className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="workouts">My Workouts</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search workouts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {EXERCISE_CATEGORIES.map(category => (
                      <SelectItem key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    {DIFFICULTY_LEVELS.map(level => (
                      <SelectItem key={level} value={level}>
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {activeTab === 'workouts' && (
                  <Select value={`${sortBy}-${sortOrder}`} onValueChange={(value) => {
                    const [sort, order] = value.split('-');
                    setSortBy(sort as 'date' | 'duration' | 'calories');
                    setSortOrder(order as 'asc' | 'desc');
                  }}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date-desc">Newest First</SelectItem>
                      <SelectItem value="date-asc">Oldest First</SelectItem>
                      <SelectItem value="duration-desc">Longest First</SelectItem>
                      <SelectItem value="duration-asc">Shortest First</SelectItem>
                      <SelectItem value="calories-desc">Most Calories</SelectItem>
                      <SelectItem value="calories-asc">Least Calories</SelectItem>
                    </SelectContent>
                  </Select>
                )}

                <Button variant="outline" onClick={clearFilters}>
                  <Filter className="h-4 w-4 mr-2" />
                  Clear
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Workouts Tab */}
        <TabsContent value="workouts" className="space-y-4">
          {filteredAndSortedWorkouts.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Activity className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No workouts found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchTerm || selectedCategory !== 'all' || selectedDifficulty !== 'all'
                    ? 'Try adjusting your filters or search terms.'
                    : 'Start tracking your fitness journey by creating your first workout.'}
                </p>
                <Button onClick={() => setShowWorkoutForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Workout
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredAndSortedWorkouts.map((workout) => (
                <Card key={workout.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{workout.name}</CardTitle>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {formatDate(workout.date)}
                          <span>•</span>
                          {getRelativeTime(workout.date)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getDifficultyColor(workout.difficulty)}>
                          {workout.difficulty}
                        </Badge>
                        <Button variant="ghost" size="sm" onClick={() => handleEditWorkout(workout)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDuplicateWorkout(workout)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteWorkout(workout.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Workout Stats */}
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          Duration
                        </div>
                        <div className="font-semibold">{formatDuration(workout.duration)}</div>
                      </div>
                      <div>
                        <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                          <Zap className="h-4 w-4" />
                          Calories
                        </div>
                        <div className="font-semibold">{workout.totalCalories}</div>
                      </div>
                      <div>
                        <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                          <Target className="h-4 w-4" />
                          Exercises
                        </div>
                        <div className="font-semibold">{workout.exercises.length}</div>
                      </div>
                    </div>

                    {/* Exercise List */}
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">Exercises:</h4>
                      <div className="space-y-1">
                        {workout.exercises.slice(0, 3).map((exercise, index) => {
                          const CategoryIcon = getCategoryIcon(exercise.category);
                          return (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <CategoryIcon className="h-4 w-4 text-muted-foreground" />
                              <span className="flex-1">{exercise.name}</span>
                              {exercise.sets && exercise.reps && (
                                <span className="text-muted-foreground">
                                  {exercise.sets}×{exercise.reps}
                                </span>
                              )}
                              {exercise.duration && (
                                <span className="text-muted-foreground">
                                  {formatDuration(exercise.duration)}
                                </span>
                              )}
                            </div>
                          );
                        })}
                        {workout.exercises.length > 3 && (
                          <div className="text-sm text-muted-foreground">
                            +{workout.exercises.length - 3} more exercises
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Tags */}
                    {workout.tags && workout.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {workout.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Notes */}
                    {workout.notes && (
                      <div className="text-sm text-muted-foreground bg-muted/50 p-2 rounded">
                        {workout.notes}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-4">
          {filteredTemplates.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No templates found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your filters to see more workout templates.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredTemplates.map((template) => (
                <Card key={template.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {template.description}
                        </p>
                      </div>
                      <Badge className={getDifficultyColor(template.difficulty)}>
                        {template.difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Template Stats */}
                    <div className="grid grid-cols-3 gap-2 text-center text-sm">
                      <div>
                        <div className="text-muted-foreground">Duration</div>
                        <div className="font-semibold">{formatDuration(template.estimatedDuration)}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Calories</div>
                        <div className="font-semibold">{template.estimatedCalories}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Exercises</div>
                        <div className="font-semibold">{template.exercises.length}</div>
                      </div>
                    </div>

                    {/* Exercise Preview */}
                    <div className="space-y-1">
                      {template.exercises.slice(0, 3).map((exercise, index) => {
                        const CategoryIcon = getCategoryIcon(exercise.category);
                        return (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <CategoryIcon className="h-4 w-4 text-muted-foreground" />
                            <span className="flex-1">{exercise.name}</span>
                          </div>
                        );
                      })}
                      {template.exercises.length > 3 && (
                        <div className="text-sm text-muted-foreground">
                          +{template.exercises.length - 3} more
                        </div>
                      )}
                    </div>

                    {/* Use Template Button */}
                    <Button 
                      className="w-full" 
                      onClick={() => handleUseTemplate(template)}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Use Template
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}