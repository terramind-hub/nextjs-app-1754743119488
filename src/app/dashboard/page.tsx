'use client';

import { Suspense } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MetricCard from '@/components/MetricCard';
import ProgressChart from '@/components/ProgressChart';
import GoalTracker from '@/components/GoalTracker';
import WorkoutForm from '@/components/WorkoutForm';
import { 
  Activity, 
  Target, 
  TrendingUp, 
  Calendar, 
  Dumbbell, 
  Heart, 
  Zap, 
  Clock, 
  ArrowRight, 
  Plus, 
  Award, 
  BarChart3,
  Timer,
  Flame,
  Trophy,
  Users,
  CheckCircle
} from 'lucide-react';
import { 
  getFitnessMetrics, 
  getRecentWorkouts, 
  SAMPLE_GOALS, 
  SAMPLE_USER_DATA,
  getWeekWorkouts,
  getMonthWorkouts
} from '@/lib/fitness-data';
import { 
  formatDate, 
  formatDuration, 
  getTimeBasedGreeting, 
  getProgressPercentage,
  formatNumber,
  getRelativeTime
} from '@/lib/utils';
import Link from 'next/link';

export default function DashboardPage() {
  const metrics = getFitnessMetrics();
  const recentWorkouts = getRecentWorkouts(5);
  const activeGoals = SAMPLE_GOALS.filter(goal => goal.status === 'active').slice(0, 3);
  const weekWorkouts = getWeekWorkouts();
  const monthWorkouts = getMonthWorkouts();
  const greeting = getTimeBasedGreeting();

  // Calculate weekly stats
  const weeklyStats = {
    workouts: weekWorkouts.length,
    totalDuration: weekWorkouts.reduce((sum, workout) => sum + workout.duration, 0),
    totalCalories: weekWorkouts.reduce((sum, workout) => sum + workout.caloriesBurned, 0),
    avgIntensity: weekWorkouts.length > 0 
      ? weekWorkouts.reduce((sum, workout) => sum + (workout.intensity || 5), 0) / weekWorkouts.length 
      : 0
  };

  // Calculate achievement data
  const achievements = [
    {
      title: 'Workout Streak',
      value: '7 days',
      icon: Flame,
      color: 'text-orange-500'
    },
    {
      title: 'Personal Best',
      value: 'Bench Press',
      icon: Trophy,
      color: 'text-yellow-500'
    },
    {
      title: 'Goals Completed',
      value: `${SAMPLE_GOALS.filter(g => g.status === 'completed').length}`,
      icon: CheckCircle,
      color: 'text-green-500'
    }
  ];

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {greeting}, {SAMPLE_USER_DATA.name}!
          </h1>
          <p className="text-muted-foreground">
            Here's your fitness overview for today
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/workouts">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Log Workout
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Today's Calories"
          value={formatNumber(metrics.caloriesBurned)}
          unit="kcal"
          icon={Flame}
          trend={12}
          color="text-orange-500"
        />
        <MetricCard
          title="Active Minutes"
          value={formatNumber(metrics.activeMinutes)}
          unit="min"
          icon={Clock}
          trend={8}
          color="text-blue-500"
        />
        <MetricCard
          title="Workouts This Week"
          value={weeklyStats.workouts.toString()}
          unit="sessions"
          icon={Dumbbell}
          trend={25}
          color="text-purple-500"
        />
        <MetricCard
          title="Current Weight"
          value={metrics.currentWeight.toString()}
          unit="kg"
          icon={Target}
          trend={-2}
          color="text-green-500"
        />
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="quick-log">Quick Log</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Weekly Summary */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  This Week's Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {weeklyStats.workouts}
                    </div>
                    <div className="text-sm text-muted-foreground">Workouts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {formatDuration(weeklyStats.totalDuration)}
                    </div>
                    <div className="text-sm text-muted-foreground">Duration</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {formatNumber(weeklyStats.totalCalories)}
                    </div>
                    <div className="text-sm text-muted-foreground">Calories</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {weeklyStats.avgIntensity.toFixed(1)}/10
                    </div>
                    <div className="text-sm text-muted-foreground">Avg Intensity</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {achievements.map((achievement, index) => {
                  const IconComponent = achievement.icon;
                  return (
                    <div key={index} className="flex items-center gap-3">
                      <div className={`p-2 rounded-full bg-muted ${achievement.color}`}>
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{achievement.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {achievement.value}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Recent Workouts */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Workouts
              </CardTitle>
              <Link href="/workouts">
                <Button variant="outline" size="sm">
                  View All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {recentWorkouts.length > 0 ? (
                <div className="space-y-4">
                  {recentWorkouts.map((workout) => (
                    <div
                      key={workout.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-full bg-primary/10">
                          <Dumbbell className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{workout.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {formatDate(workout.date)} • {formatDuration(workout.duration)}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">
                          {formatNumber(workout.caloriesBurned)} kcal
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {workout.type}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Dumbbell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No recent workouts found</p>
                  <p className="text-sm">Start logging your workouts to see them here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Progress Tab */}
        <TabsContent value="progress" className="space-y-6">
          <Suspense fallback={<div>Loading progress charts...</div>}>
            <ProgressChart />
          </Suspense>
        </TabsContent>

        {/* Goals Tab */}
        <TabsContent value="goals" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Active Goals Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Active Goals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeGoals.length > 0 ? (
                  activeGoals.map((goal) => {
                    const progress = getProgressPercentage(goal.currentValue, goal.targetValue);
                    return (
                      <div key={goal.id} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{goal.title}</span>
                          <span className="text-sm text-muted-foreground">
                            {progress}%
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          />
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {goal.currentValue} / {goal.targetValue} {goal.unit}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    <Target className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No active goals</p>
                  </div>
                )}
                <Link href="/goals">
                  <Button variant="outline" className="w-full">
                    Manage Goals
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Goal Tracker Component */}
            <div className="lg:col-span-1">
              <Suspense fallback={<div>Loading goal tracker...</div>}>
                <GoalTracker />
              </Suspense>
            </div>
          </div>
        </TabsContent>

        {/* Quick Log Tab */}
        <TabsContent value="quick-log" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Quick Workout Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<div>Loading workout form...</div>}>
                <WorkoutForm
                  onSubmit={(workout) => {
                    console.log('Workout logged:', workout);
                    // Handle workout submission
                  }}
                />
              </Suspense>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}