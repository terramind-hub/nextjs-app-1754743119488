'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Minus, Clock, Target, Dumbbell, X } from 'lucide-react';
import { cn, generateId, formatDuration } from '@/lib/utils';
import { EXERCISE_CATEGORIES, MUSCLE_GROUPS, DIFFICULTY_LEVELS, SAMPLE_EXERCISES } from '@/lib/fitness-data';

interface Exercise {
  id: string;
  name: string;
  category: string;
  muscleGroups: string[];
  sets?: number;
  reps?: number;
  weight?: number;
  duration?: number;
  distance?: number;
  restTime?: number;
  notes?: string;
}

interface WorkoutFormProps {
  onSubmit?: (workout: any) => void;
  onCancel?: () => void;
  initialData?: any;
  className?: string;
}

export default function WorkoutForm({ onSubmit, onCancel, initialData, className }: WorkoutFormProps) {
  const [workoutName, setWorkoutName] = useState(initialData?.name || '');
  const [workoutNotes, setWorkoutNotes] = useState(initialData?.notes || '');
  const [workoutDuration, setWorkoutDuration] = useState(initialData?.duration || 0);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [exercises, setExercises] = useState<Exercise[]>(initialData?.exercises || []);
  const [activeTab, setActiveTab] = useState('details');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter exercises based on search and category
  const filteredExercises = SAMPLE_EXERCISES.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || exercise.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addExercise = (exerciseTemplate: any) => {
    const newExercise: Exercise = {
      id: generateId(),
      name: exerciseTemplate.name,
      category: exerciseTemplate.category,
      muscleGroups: exerciseTemplate.muscleGroups,
      sets: exerciseTemplate.category === 'strength' ? 3 : undefined,
      reps: exerciseTemplate.category === 'strength' ? 10 : undefined,
      weight: exerciseTemplate.category === 'strength' ? 0 : undefined,
      duration: exerciseTemplate.category === 'cardio' ? 30 : undefined,
      distance: exerciseTemplate.category === 'cardio' ? 0 : undefined,
      restTime: 60,
      notes: ''
    };
    setExercises([...exercises, newExercise]);
    setActiveTab('exercises');
  };

  const updateExercise = (id: string, updates: Partial<Exercise>) => {
    setExercises(exercises.map(ex => ex.id === id ? { ...ex, ...updates } : ex));
  };

  const removeExercise = (id: string) => {
    setExercises(exercises.filter(ex => ex.id !== id));
  };

  const duplicateExercise = (exercise: Exercise) => {
    const duplicated = { ...exercise, id: generateId() };
    setExercises([...exercises, duplicated]);
  };

  const handleSubmit = () => {
    if (!workoutName.trim()) {
      alert('Please enter a workout name');
      return;
    }

    if (exercises.length === 0) {
      alert('Please add at least one exercise');
      return;
    }

    const workout = {
      id: initialData?.id || generateId(),
      name: workoutName,
      notes: workoutNotes,
      duration: workoutDuration,
      exercises,
      date: initialData?.date || new Date().toISOString(),
      createdAt: initialData?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSubmit?.(workout);
  };

  const renderExerciseForm = (exercise: Exercise) => {
    const isStrength = exercise.category === 'strength';
    const isCardio = exercise.category === 'cardio';

    return (
      <Card key={exercise.id} className="p-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h4 className="font-semibold text-lg">{exercise.name}</h4>
            <div className="flex flex-wrap gap-1 mt-1">
              <Badge variant="secondary" className="text-xs">
                {exercise.category}
              </Badge>
              {exercise.muscleGroups.map(muscle => (
                <Badge key={muscle} variant="outline" className="text-xs">
                  {muscle}
                </Badge>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => duplicateExercise(exercise)}
              className="h-8 w-8 p-0"
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => removeExercise(exercise.id)}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {isStrength && (
            <>
              <div>
                <Label htmlFor={`sets-${exercise.id}`} className="text-sm">Sets</Label>
                <Input
                  id={`sets-${exercise.id}`}
                  type="number"
                  value={exercise.sets || ''}
                  onChange={(e) => updateExercise(exercise.id, { sets: parseInt(e.target.value) || 0 })}
                  className="mt-1"
                  min="1"
                />
              </div>
              <div>
                <Label htmlFor={`reps-${exercise.id}`} className="text-sm">Reps</Label>
                <Input
                  id={`reps-${exercise.id}`}
                  type="number"
                  value={exercise.reps || ''}
                  onChange={(e) => updateExercise(exercise.id, { reps: parseInt(e.target.value) || 0 })}
                  className="mt-1"
                  min="1"
                />
              </div>
              <div>
                <Label htmlFor={`weight-${exercise.id}`} className="text-sm">Weight (lbs)</Label>
                <Input
                  id={`weight-${exercise.id}`}
                  type="number"
                  value={exercise.weight || ''}
                  onChange={(e) => updateExercise(exercise.id, { weight: parseFloat(e.target.value) || 0 })}
                  className="mt-1"
                  min="0"
                  step="0.5"
                />
              </div>
            </>
          )}

          {isCardio && (
            <>
              <div>
                <Label htmlFor={`duration-${exercise.id}`} className="text-sm">Duration (min)</Label>
                <Input
                  id={`duration-${exercise.id}`}
                  type="number"
                  value={exercise.duration || ''}
                  onChange={(e) => updateExercise(exercise.id, { duration: parseInt(e.target.value) || 0 })}
                  className="mt-1"
                  min="1"
                />
              </div>
              <div>
                <Label htmlFor={`distance-${exercise.id}`} className="text-sm">Distance (miles)</Label>
                <Input
                  id={`distance-${exercise.id}`}
                  type="number"
                  value={exercise.distance || ''}
                  onChange={(e) => updateExercise(exercise.id, { distance: parseFloat(e.target.value) || 0 })}
                  className="mt-1"
                  min="0"
                  step="0.1"
                />
              </div>
            </>
          )}

          <div>
            <Label htmlFor={`rest-${exercise.id}`} className="text-sm">Rest (sec)</Label>
            <Input
              id={`rest-${exercise.id}`}
              type="number"
              value={exercise.restTime || ''}
              onChange={(e) => updateExercise(exercise.id, { restTime: parseInt(e.target.value) || 0 })}
              className="mt-1"
              min="0"
              step="15"
            />
          </div>
        </div>

        <div>
          <Label htmlFor={`notes-${exercise.id}`} className="text-sm">Notes</Label>
          <Textarea
            id={`notes-${exercise.id}`}
            value={exercise.notes || ''}
            onChange={(e) => updateExercise(exercise.id, { notes: e.target.value })}
            className="mt-1"
            rows={2}
            placeholder="Exercise notes..."
          />
        </div>
      </Card>
    );
  };

  return (
    <div className={cn("space-y-6", className)}>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5" />
            {initialData ? 'Edit Workout' : 'Create New Workout'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="exercises">
                Exercises ({exercises.length})
              </TabsTrigger>
              <TabsTrigger value="library">Exercise Library</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-4 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="workout-name">Workout Name *</Label>
                  <Input
                    id="workout-name"
                    value={workoutName}
                    onChange={(e) => setWorkoutName(e.target.value)}
                    placeholder="e.g., Upper Body Strength"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workout-duration">Duration (minutes)</Label>
                  <Input
                    id="workout-duration"
                    type="number"
                    value={workoutDuration}
                    onChange={(e) => setWorkoutDuration(parseInt(e.target.value) || 0)}
                    placeholder="60"
                    min="1"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="workout-notes">Workout Notes</Label>
                <Textarea
                  id="workout-notes"
                  value={workoutNotes}
                  onChange={(e) => setWorkoutNotes(e.target.value)}
                  placeholder="Add any notes about this workout..."
                  rows={3}
                />
              </div>
            </TabsContent>

            <TabsContent value="exercises" className="space-y-4 mt-6">
              {exercises.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Dumbbell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No exercises added yet</p>
                  <p className="text-sm">Switch to the Exercise Library tab to add exercises</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {exercises.map(renderExerciseForm)}
                </div>
              )}
            </TabsContent>

            <TabsContent value="library" className="space-y-4 mt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search exercises..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Categories</SelectItem>
                    {EXERCISE_CATEGORIES.map(category => (
                      <SelectItem key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                {filteredExercises.map(exercise => (
                  <Card key={exercise.id} className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{exercise.name}</h4>
                      <Button
                        size="sm"
                        onClick={() => addExercise(exercise)}
                        className="h-8 px-3"
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {exercise.category}
                      </Badge>
                      {exercise.muscleGroups.slice(0, 2).map(muscle => (
                        <Badge key={muscle} variant="outline" className="text-xs">
                          {muscle}
                        </Badge>
                      ))}
                      {exercise.muscleGroups.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{exercise.muscleGroups.length - 2}
                        </Badge>
                      )}
                    </div>
                    {exercise.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {exercise.description}
                      </p>
                    )}
                  </Card>
                ))}
              </div>

              {filteredExercises.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No exercises found</p>
                  <p className="text-sm">Try adjusting your search or category filter</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        {onCancel && (
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button onClick={handleSubmit} className="min-w-24">
          {initialData ? 'Update Workout' : 'Save Workout'}
        </Button>
      </div>
    </div>
  );
}