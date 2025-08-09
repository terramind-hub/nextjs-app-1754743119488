'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Target, 
  Plus, 
  Edit, 
  Trash2, 
  Calendar, 
  TrendingUp, 
  Award, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Trophy,
  Zap,
  Activity,
  Heart,
  Dumbbell
} from 'lucide-react';
import { cn, formatDate, getProgressPercentage, getProgressColor, generateId } from '@/lib/utils';
import { SAMPLE_GOALS, calculateGoalProgress } from '@/lib/fitness-data';

interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'weight_loss' | 'muscle_gain' | 'endurance' | 'strength' | 'general';
  targetValue: number;
  currentValue: number;
  unit: string;
  targetDate: string;
  createdAt: string;
  status: 'active' | 'completed' | 'paused';
  priority: 'low' | 'medium' | 'high';
}

interface GoalTrackerProps {
  className?: string;
}

const GOAL_CATEGORIES = [
  { value: 'weight_loss', label: 'Weight Loss', icon: TrendingUp, color: 'text-red-500' },
  { value: 'muscle_gain', label: 'Muscle Gain', icon: Dumbbell, color: 'text-blue-500' },
  { value: 'endurance', label: 'Endurance', icon: Heart, color: 'text-green-500' },
  { value: 'strength', label: 'Strength', icon: Zap, color: 'text-yellow-500' },
  { value: 'general', label: 'General Fitness', icon: Activity, color: 'text-purple-500' }
];

const PRIORITY_COLORS = {
  low: 'bg-gray-100 text-gray-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800'
};

export default function GoalTracker({ className }: GoalTrackerProps) {
  const [goals, setGoals] = useState<Goal[]>(SAMPLE_GOALS);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'paused'>('all');
  const [sortBy, setSortBy] = useState<'priority' | 'progress' | 'deadline'>('priority');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'general' as Goal['category'],
    targetValue: 0,
    currentValue: 0,
    unit: '',
    targetDate: '',
    priority: 'medium' as Goal['priority']
  });

  const filteredAndSortedGoals = useMemo(() => {
    let filtered = goals;

    // Apply filter
    if (filter !== 'all') {
      filtered = goals.filter(goal => goal.status === filter);
    }

    // Apply sorting
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'progress':
          const progressA = getProgressPercentage(a.currentValue, a.targetValue);
          const progressB = getProgressPercentage(b.currentValue, b.targetValue);
          return progressB - progressA;
        case 'deadline':
          return new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime();
        default:
          return 0;
      }
    });
  }, [goals, filter, sortBy]);

  const goalStats = useMemo(() => {
    const total = goals.length;
    const completed = goals.filter(g => g.status === 'completed').length;
    const active = goals.filter(g => g.status === 'active').length;
    const overdue = goals.filter(g => 
      g.status === 'active' && new Date(g.targetDate) < new Date()
    ).length;

    return { total, completed, active, overdue };
  }, [goals]);

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'general',
      targetValue: 0,
      currentValue: 0,
      unit: '',
      targetDate: '',
      priority: 'medium'
    });
    setEditingGoal(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingGoal) {
      setGoals(goals.map(goal => 
        goal.id === editingGoal.id 
          ? { ...goal, ...formData }
          : goal
      ));
    } else {
      const newGoal: Goal = {
        id: generateId(),
        ...formData,
        createdAt: new Date().toISOString(),
        status: 'active'
      };
      setGoals([...goals, newGoal]);
    }

    resetForm();
    setIsDialogOpen(false);
  };

  const handleEdit = (goal: Goal) => {
    setEditingGoal(goal);
    setFormData({
      title: goal.title,
      description: goal.description,
      category: goal.category,
      targetValue: goal.targetValue,
      currentValue: goal.currentValue,
      unit: goal.unit,
      targetDate: goal.targetDate,
      priority: goal.priority
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (goalId: string) => {
    setGoals(goals.filter(goal => goal.id !== goalId));
  };

  const updateGoalProgress = (goalId: string, newValue: number) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const updatedGoal = { ...goal, currentValue: newValue };
        // Auto-complete if target reached
        if (newValue >= goal.targetValue && goal.status === 'active') {
          updatedGoal.status = 'completed';
        }
        return updatedGoal;
      }
      return goal;
    }));
  };

  const toggleGoalStatus = (goalId: string) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        let newStatus: Goal['status'];
        switch (goal.status) {
          case 'active':
            newStatus = 'paused';
            break;
          case 'paused':
            newStatus = 'active';
            break;
          case 'completed':
            newStatus = 'active';
            break;
          default:
            newStatus = 'active';
        }
        return { ...goal, status: newStatus };
      }
      return goal;
    }));
  };

  const getCategoryIcon = (category: Goal['category']) => {
    const categoryData = GOAL_CATEGORIES.find(c => c.value === category);
    return categoryData?.icon || Target;
  };

  const getCategoryColor = (category: Goal['category']) => {
    const categoryData = GOAL_CATEGORIES.find(c => c.value === category);
    return categoryData?.color || 'text-gray-500';
  };

  const isOverdue = (goal: Goal) => {
    return goal.status === 'active' && new Date(goal.targetDate) < new Date();
  };

  const getDaysUntilDeadline = (targetDate: string) => {
    const today = new Date();
    const deadline = new Date(targetDate);
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header with Stats */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Goal Tracker</h2>
          <p className="text-muted-foreground">Set, track, and achieve your fitness goals</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="h-4 w-4 mr-2" />
              Add Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingGoal ? 'Edit Goal' : 'Create New Goal'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Goal Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Lose 10 pounds"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your goal in detail..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value: Goal['category']) => 
                      setFormData({ ...formData, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {GOAL_CATEGORIES.map(category => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value: Goal['priority']) => 
                      setFormData({ ...formData, priority: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="targetValue">Target</Label>
                  <Input
                    id="targetValue"
                    type="number"
                    value={formData.targetValue}
                    onChange={(e) => setFormData({ ...formData, targetValue: Number(e.target.value) })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="currentValue">Current</Label>
                  <Input
                    id="currentValue"
                    type="number"
                    value={formData.currentValue}
                    onChange={(e) => setFormData({ ...formData, currentValue: Number(e.target.value) })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="unit">Unit</Label>
                  <Input
                    id="unit"
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    placeholder="lbs, kg, miles..."
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="targetDate">Target Date</Label>
                <Input
                  id="targetDate"
                  type="date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                  required
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  {editingGoal ? 'Update Goal' : 'Create Goal'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Total Goals</p>
                <p className="text-2xl font-bold">{goalStats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold">{goalStats.active}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{goalStats.completed}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Overdue</p>
                <p className="text-2xl font-bold">{goalStats.overdue}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Tabs value={filter} onValueChange={(value: any) => setFilter(value)} className="flex-1">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="paused">Paused</TabsTrigger>
          </TabsList>
        </Tabs>

        <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Sort by..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="priority">Priority</SelectItem>
            <SelectItem value="progress">Progress</SelectItem>
            <SelectItem value="deadline">Deadline</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Goals List */}
      <div className="grid gap-4">
        {filteredAndSortedGoals.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No goals found</h3>
              <p className="text-muted-foreground mb-4">
                {filter === 'all' 
                  ? "Start by creating your first fitness goal!"
                  : `No ${filter} goals at the moment.`
                }
              </p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Goal
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredAndSortedGoals.map((goal) => {
            const progress = getProgressPercentage(goal.currentValue, goal.targetValue);
            const progressColor = getProgressColor(progress);
            const CategoryIcon = getCategoryIcon(goal.category);
            const daysUntilDeadline = getDaysUntilDeadline(goal.targetDate);
            const overdue = isOverdue(goal);

            return (
              <Card key={goal.id} className={cn(
                "transition-all hover:shadow-md",
                goal.status === 'completed' && "bg-green-50 border-green-200",
                goal.status === 'paused' && "bg-gray-50 border-gray-200",
                overdue && "bg-red-50 border-red-200"
              )}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={cn("p-2 rounded-lg bg-gray-100", getCategoryColor(goal.category))}>
                        <CategoryIcon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-lg">{goal.title}</CardTitle>
                          <Badge className={cn("text-xs", PRIORITY_COLORS[goal.priority])}>
                            {goal.priority}
                          </Badge>
                          {goal.status === 'completed' && (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                          {goal.status === 'paused' && (
                            <Badge className="bg-gray-100 text-gray-800">
                              Paused
                            </Badge>
                          )}
                          {overdue && (
                            <Badge className="bg-red-100 text-red-800">
                              <AlertCircle className="h-3 w-3 mr-1" />
                              Overdue
                            </Badge>
                          )}
                        </div>
                        {goal.description && (
                          <p className="text-sm text-muted-foreground">{goal.description}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(goal)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(goal.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-muted-foreground">
                        {goal.currentValue} / {goal.targetValue} {goal.unit}
                      </span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <div className="flex justify-between items-center mt-1">
                      <span className={cn("text-sm font-medium", progressColor)}>
                        {progress.toFixed(1)}%
                      </span>
                      {goal.status === 'active' && (
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            value={goal.currentValue}
                            onChange={(e) => updateGoalProgress(goal.id, Number(e.target.value))}
                            className="w-20 h-6 text-xs"
                            step="0.1"
                          />
                          <span className="text-xs text-muted-foreground">{goal.unit}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Target: {formatDate(goal.targetDate)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span className={cn(
                        overdue ? "text-red-600" : 
                        daysUntilDeadline <= 7 ? "text-yellow-600" : 
                        "text-muted-foreground"
                      )}>
                        {overdue 
                          ? `${Math.abs(daysUntilDeadline)} days overdue`
                          : daysUntilDeadline === 0 
                            ? "Due today"
                            : `${daysUntilDeadline} days left`
                        }
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleGoalStatus(goal.id)}
                      className="flex-1"
                    >
                      {goal.status === 'active' ? 'Pause' : 
                       goal.status === 'paused' ? 'Resume' : 'Reactivate'}
                    </Button>
                    {goal.status === 'active' && progress < 100 && (
                      <Button
                        size="sm"
                        onClick={() => updateGoalProgress(goal.id, goal.targetValue)}
                        className="flex-1"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark Complete
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}