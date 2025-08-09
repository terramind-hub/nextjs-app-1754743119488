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
import GoalTracker from '@/components/GoalTracker';
import ProgressChart from '@/components/ProgressChart';
import MetricCard from '@/components/MetricCard';
import { Target, Plus, Edit, Trash2, Calendar, TrendingUp, Award, Clock, CheckCircle, AlertCircle, Trophy, Zap, Activity, Heart, Dumbbell, Filter, Search, BarChart3, PieChart, LineChart, Timer, Flame, Users, Star, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { cn, formatDate, getProgressPercentage, getProgressColor, generateId, formatNumber, formatDuration, getRelativeTime } from '@/lib/utils';
import { SAMPLE_GOALS, calculateGoalProgress, getFitnessMetrics, SAMPLE_WORKOUT_HISTORY } from '@/lib/fitness-data';

interface Goal {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: string;
  status: 'active' | 'completed' | 'paused';
  createdAt: string;
}

const GOAL_CATEGORIES = [
  { value: 'weight_loss', label: 'Weight Loss', icon: TrendingDown },
  { value: 'muscle_gain', label: 'Muscle Gain', icon: Dumbbell },
  { value: 'endurance', label: 'Endurance', icon: Heart },
  { value: 'strength', label: 'Strength', icon: Zap },
  { value: 'flexibility', label: 'Flexibility', icon: Activity },
  { value: 'general', label: 'General Fitness', icon: Target },
];

const PRIORITY_COLORS = {
  low: 'bg-blue-100 text-blue-800 border-blue-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  high: 'bg-red-100 text-red-800 border-red-200',
};

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(SAMPLE_GOALS);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [sortBy, setSortBy] = useState('deadline');
  const [newGoal, setNewGoal] = useState<Partial<Goal>>({
    title: '',
    description: '',
    category: 'general',
    priority: 'medium',
    targetValue: 0,
    currentValue: 0,
    unit: '',
    deadline: '',
    status: 'active',
  });

  const metrics = getFitnessMetrics();

  // Filter and sort goals
  const filteredAndSortedGoals = useMemo(() => {
    let filtered = goals.filter((goal) => {
      const matchesSearch = goal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           goal.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || goal.category === filterCategory;
      const matchesStatus = filterStatus === 'all' || goal.status === filterStatus;
      const matchesPriority = filterPriority === 'all' || goal.priority === filterPriority;
      
      return matchesSearch && matchesCategory && matchesStatus && matchesPriority;
    });

    // Sort goals
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'deadline':
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'progress':
          const progressA = getProgressPercentage(a.currentValue, a.targetValue);
          const progressB = getProgressPercentage(b.currentValue, b.targetValue);
          return progressB - progressA;
        case 'created':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [goals, searchTerm, filterCategory, filterStatus, filterPriority, sortBy]);

  // Calculate goal statistics
  const goalStats = useMemo(() => {
    const total = goals.length;
    const completed = goals.filter(g => g.status === 'completed').length;
    const active = goals.filter(g => g.status === 'active').length;
    const overdue = goals.filter(g => {
      const today = new Date();
      const deadline = new Date(g.deadline);
      return g.status === 'active' && deadline < today;
    }).length;

    return { total, completed, active, overdue };
  }, [goals]);

  // Calculate category distribution
  const categoryData = useMemo(() => {
    const categoryData = GOAL_CATEGORIES.map(category => {
      const count = goals.filter(g => g.category === category.value).length;
      return {
        name: category.label,
        value: count,
        color: `hsl(${Math.random() * 360}, 70%, 50%)`,
      };
    }).filter(item => item.value > 0);

    return categoryData;
  }, [goals]);

  const resetForm = () => {
    setNewGoal({
      title: '',
      description: '',
      category: 'general',
      priority: 'medium',
      targetValue: 0,
      currentValue: 0,
      unit: '',
      deadline: '',
      status: 'active',
    });
    setEditingGoal(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingGoal) {
      // Update existing goal
      const updatedGoal = {
        ...editingGoal,
        ...newGoal,
      } as Goal;
      
      setGoals(goals.map(g => g.id === editingGoal.id ? updatedGoal : g));
    } else {
      // Create new goal
      const goal: Goal = {
        id: generateId(),
        title: newGoal.title || '',
        description: newGoal.description || '',
        category: newGoal.category || 'general',
        priority: newGoal.priority || 'medium',
        targetValue: newGoal.targetValue || 0,
        currentValue: newGoal.currentValue || 0,
        unit: newGoal.unit || '',
        deadline: newGoal.deadline || '',
        status: newGoal.status || 'active',
        createdAt: new Date().toISOString(),
      };
      
      setGoals([...goals, goal]);
    }
    
    resetForm();
    setIsDialogOpen(false);
  };

  const handleEdit = (goal: Goal) => {
    setEditingGoal(goal);
    setNewGoal(goal);
    setIsDialogOpen(true);
  };

  const handleDelete = (goalId: string) => {
    setGoals(goals.filter(g => g.id !== goalId));
  };

  const updateGoalProgress = (goalId: string, newValue: number) => {
    setGoals(goals.map(g => 
      g.id === goalId 
        ? { ...g, currentValue: Math.max(0, newValue) }
        : g
    ));
  };

  const toggleGoalStatus = (goalId: string) => {
    setGoals(goals.map(g => {
      if (g.id === goalId) {
        const newStatus = g.status === 'completed' ? 'active' : 'completed';
        return { ...g, status: newStatus };
      }
      return g;
    }));
  };

  const getCategoryIcon = (category: string) => {
    const categoryData = GOAL_CATEGORIES.find(c => c.value === category);
    return categoryData?.icon || Target;
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      weight_loss: 'bg-red-100 text-red-800 border-red-200',
      muscle_gain: 'bg-blue-100 text-blue-800 border-blue-200',
      endurance: 'bg-green-100 text-green-800 border-green-200',
      strength: 'bg-purple-100 text-purple-800 border-purple-200',
      flexibility: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      general: 'bg-gray-100 text-gray-800 border-gray-200',
    };
    return colors[category as keyof typeof colors] || colors.general;
  };

  const isOverdue = (deadline: string, status: string) => {
    if (status === 'completed') return false;
    const today = new Date();
    const deadlineDate = new Date(deadline);
    return deadlineDate < today;
  };

  const getDaysUntilDeadline = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterCategory('all');
    setFilterStatus('all');
    setFilterPriority('all');
    setSortBy('deadline');
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Goals</h1>
          <p className="text-muted-foreground">Set, track, and achieve your fitness goals</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { resetForm(); setIsDialogOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingGoal ? 'Edit Goal' : 'Create New Goal'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Goal Title</Label>
                <Input
                  id="title"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  placeholder="e.g., Lose 10 pounds"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  placeholder="Describe your goal in detail..."
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={newGoal.category}
                    onValueChange={(value) => setNewGoal({ ...newGoal, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {GOAL_CATEGORIES.map((category) => (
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
                    value={newGoal.priority}
                    onValueChange={(value: 'low' | 'medium' | 'high') => setNewGoal({ ...newGoal, priority: value })}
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
                    value={newGoal.targetValue}
                    onChange={(e) => setNewGoal({ ...newGoal, targetValue: parseFloat(e.target.value) || 0 })}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="currentValue">Current</Label>
                  <Input
                    id="currentValue"
                    type="number"
                    value={newGoal.currentValue}
                    onChange={(e) => setNewGoal({ ...newGoal, currentValue: parseFloat(e.target.value) || 0 })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="unit">Unit</Label>
                  <Input
                    id="unit"
                    value={newGoal.unit}
                    onChange={(e) => setNewGoal({ ...newGoal, unit: e.target.value })}
                    placeholder="lbs, kg, miles..."
                    required
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="deadline">Deadline</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                  required
                />
              </div>
              
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingGoal ? 'Update Goal' : 'Create Goal'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Goal Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard
          title="Total Goals"
          value={goalStats.total}
          icon={Target}
          trend={{ value: 0, isPositive: true }}
        />
        <MetricCard
          title="Active Goals"
          value={goalStats.active}
          icon={Activity}
          trend={{ value: 0, isPositive: true }}
        />
        <MetricCard
          title="Completed"
          value={goalStats.completed}
          icon={CheckCircle}
          trend={{ value: 0, isPositive: true }}
        />
        <MetricCard
          title="Overdue"
          value={goalStats.overdue}
          icon={AlertCircle}
          trend={{ value: 0, isPositive: false }}
        />
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters & Search
            </CardTitle>
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Clear All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <Label htmlFor="search">Search Goals</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search goals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="category-filter">Category</Label>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {GOAL_CATEGORIES.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="status-filter">Status</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="priority-filter">Priority</Label>
              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="sort-by">Sort By</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deadline">Deadline</SelectItem>
                  <SelectItem value="priority">Priority</SelectItem>
                  <SelectItem value="progress">Progress</SelectItem>
                  <SelectItem value="created">Created Date</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredAndSortedGoals.map((goal) => {
          const progress = getProgressPercentage(goal.currentValue, goal.targetValue);
          const progressColor = getProgressColor(progress);
          const CategoryIcon = getCategoryIcon(goal.category);
          const daysUntilDeadline = getDaysUntilDeadline(goal.deadline);
          const overdue = isOverdue(goal.deadline, goal.status);

          return (
            <Card key={goal.id} className={cn(
              "goal-card transition-all duration-200 hover:shadow-md",
              goal.status === 'completed' && "bg-green-50 border-green-200",
              overdue && "bg-red-50 border-red-200"
            )}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-2 rounded-lg",
                      getCategoryColor(goal.category)
                    )}>
                      <CategoryIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{goal.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {goal.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge className={PRIORITY_COLORS[goal.priority]}>
                      {goal.priority}
                    </Badge>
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
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm text-muted-foreground">
                      {goal.currentValue} / {goal.targetValue} {goal.unit}
                    </span>
                  </div>
                  <Progress value={progress} className="goal-progress" />
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>{progress.toFixed(1)}% complete</span>
                    <span className={cn(
                      "font-medium",
                      progressColor === 'green' && "text-green-600",
                      progressColor === 'yellow' && "text-yellow-600",
                      progressColor === 'red' && "text-red-600"
                    )}>
                      {goal.targetValue - goal.currentValue} {goal.unit} remaining
                    </span>
                  </div>
                </div>
                
                {/* Deadline and Status */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4" />
                    <span className={cn(
                      overdue && "text-red-600 font-medium"
                    )}>
                      {overdue ? 'Overdue' : daysUntilDeadline === 0 ? 'Due today' : 
                       daysUntilDeadline === 1 ? 'Due tomorrow' : 
                       daysUntilDeadline > 0 ? `${daysUntilDeadline} days left` : 
                       `${Math.abs(daysUntilDeadline)} days overdue`}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge variant={goal.status === 'completed' ? 'default' : 'secondary'}>
                      {goal.status}
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleGoalStatus(goal.id)}
                    >
                      {goal.status === 'completed' ? (
                        <>
                          <Activity className="h-4 w-4 mr-1" />
                          Reactivate
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Complete
                        </>
                      )}
                    </Button>
                  </div>
                </div>
                
                {/* Progress Update */}
                {goal.status === 'active' && (
                  <div className="flex items-center gap-2 pt-2 border-t">
                    <Label htmlFor={`progress-${goal.id}`} className="text-sm">
                      Update progress:
                    </Label>
                    <Input
                      id={`progress-${goal.id}`}
                      type="number"
                      value={goal.currentValue}
                      onChange={(e) => updateGoalProgress(goal.id, parseFloat(e.target.value) || 0)}
                      className="w-20"
                      step="0.1"
                    />
                    <span className="text-sm text-muted-foreground">{goal.unit}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredAndSortedGoals.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No goals found</h3>
            <p className="text-muted-foreground mb-4">
              {goals.length === 0 
                ? "Start by creating your first fitness goal!"
                : "Try adjusting your filters or search terms."
              }
            </p>
            <Button onClick={() => { resetForm(); setIsDialogOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Goal
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Goal Analytics */}
      {goals.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Goal Progress Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ProgressChart 
                data={goals.map(goal => ({
                  name: goal.title,
                  progress: getProgressPercentage(goal.currentValue, goal.targetValue),
                  target: goal.targetValue,
                  current: goal.currentValue,
                }))}
                type="progress"
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Goals by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categoryData.map((category, index) => (
                  <div key={category.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="text-sm font-medium">{category.name}</span>
                    </div>
                    <Badge variant="secondary">{category.value}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}