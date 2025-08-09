'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { MetricCard } from '@/components/MetricCard';
import { ProgressChart } from '@/components/ProgressChart';
import { TrendingUp, TrendingDown, Target, Calendar, Activity, Zap, Clock, Award, BarChart3, PieChart as PieChartIcon, LineChart as LineChartIcon, Trophy, Flame, Heart, Dumbbell, Timer, CheckCircle, AlertCircle, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { cn, formatNumber, formatDate, getProgressPercentage, getProgressColor, formatWeight, formatDuration } from '@/lib/utils';
import { SAMPLE_PROGRESS_DATA, SAMPLE_WORKOUT_HISTORY, SAMPLE_GOALS, getFitnessMetrics, calculateGoalProgress } from '@/lib/fitness-data';

export default function ProgressPage() {
  const [timeRange, setTimeRange] = useState('30');
  const [selectedMetric, setSelectedMetric] = useState('weight');
  const [chartType, setChartType] = useState('line');

  const metrics = getFitnessMetrics();
  
  // Calculate progress data based on time range
  const progressData = useMemo(() => {
    const days = parseInt(timeRange);
    const now = new Date();
    const startDate = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));
    
    return SAMPLE_PROGRESS_DATA.filter(data => {
      const dataDate = new Date(data.date);
      return dataDate >= startDate && dataDate <= now;
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [timeRange]);

  // Calculate workout statistics
  const workoutStats = useMemo(() => {
    const days = parseInt(timeRange);
    const now = new Date();
    const startDate = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));
    
    const workoutsInRange = SAMPLE_WORKOUT_HISTORY.filter(workout => {
      const workoutDate = new Date(workout.date);
      return workoutDate >= startDate && workoutDate <= now;
    });

    const totalWorkouts = workoutsInRange.length;
    const totalDuration = workoutsInRange.reduce((sum, workout) => sum + workout.duration, 0);
    const totalCalories = workoutsInRange.reduce((sum, workout) => sum + workout.caloriesBurned, 0);
    const avgDuration = totalWorkouts > 0 ? totalDuration / totalWorkouts : 0;
    const avgCalories = totalWorkouts > 0 ? totalCalories / totalWorkouts : 0;

    // Calculate workout frequency by type
    const workoutTypes = workoutsInRange.reduce((acc, workout) => {
      acc[workout.type] = (acc[workout.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      totalWorkouts,
      totalDuration,
      totalCalories,
      avgDuration,
      avgCalories,
      workoutTypes
    };
  }, [timeRange]);

  // Calculate goal progress
  const goalProgress = useMemo(() => {
    return SAMPLE_GOALS.map(goal => ({
      ...goal,
      progress: calculateGoalProgress(goal)
    }));
  }, []);

  // Calculate trends
  const trends = useMemo(() => {
    if (progressData.length < 2) return {};

    const latest = progressData[progressData.length - 1];
    const previous = progressData[progressData.length - 2];

    const weightChange = latest.weight - previous.weight;
    const bodyFatChange = latest.bodyFat - previous.bodyFat;
    const muscleMassChange = latest.muscleMass - previous.muscleMass;

    return {
      weight: {
        value: weightChange,
        trend: weightChange > 0 ? 'up' : weightChange < 0 ? 'down' : 'stable',
        percentage: previous.weight > 0 ? Math.abs((weightChange / previous.weight) * 100) : 0
      },
      bodyFat: {
        value: bodyFatChange,
        trend: bodyFatChange > 0 ? 'up' : bodyFatChange < 0 ? 'down' : 'stable',
        percentage: previous.bodyFat > 0 ? Math.abs((bodyFatChange / previous.bodyFat) * 100) : 0
      },
      muscleMass: {
        value: muscleMassChange,
        trend: muscleMassChange > 0 ? 'up' : muscleMassChange < 0 ? 'down' : 'stable',
        percentage: previous.muscleMass > 0 ? Math.abs((muscleMassChange / previous.muscleMass) * 100) : 0
      }
    };
  }, [progressData]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return ArrowUp;
      case 'down': return ArrowDown;
      default: return Minus;
    }
  };

  const getTrendColor = (trend: string, isPositive: boolean = true) => {
    if (trend === 'stable') return 'text-gray-500';
    const isGoodTrend = (trend === 'up' && isPositive) || (trend === 'down' && !isPositive);
    return isGoodTrend ? 'text-green-500' : 'text-red-500';
  };

  // Personal records
  const personalRecords = useMemo(() => {
    const records = [
      {
        exercise: 'Bench Press',
        weight: 185,
        date: '2024-01-15',
        improvement: '+10 lbs'
      },
      {
        exercise: '5K Run',
        time: '22:30',
        date: '2024-01-20',
        improvement: '-45s'
      },
      {
        exercise: 'Deadlift',
        weight: 275,
        date: '2024-01-18',
        improvement: '+15 lbs'
      },
      {
        exercise: 'Plank',
        time: '3:45',
        date: '2024-01-22',
        improvement: '+30s'
      }
    ];

    return records;
  }, []);

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Progress Tracking</h1>
          <p className="text-muted-foreground">Monitor your fitness journey and achievements</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">7 Days</SelectItem>
              <SelectItem value="30">30 Days</SelectItem>
              <SelectItem value="90">90 Days</SelectItem>
              <SelectItem value="365">1 Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Workouts"
          value={workoutStats.totalWorkouts.toString()}
          icon={Activity}
          trend={workoutStats.totalWorkouts > 0 ? 'up' : 'stable'}
          trendValue={`${timeRange} days`}
          className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900"
        />
        <MetricCard
          title="Total Duration"
          value={formatDuration(workoutStats.totalDuration)}
          icon={Clock}
          trend="up"
          trendValue={`Avg: ${formatDuration(workoutStats.avgDuration)}`}
          className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900"
        />
        <MetricCard
          title="Calories Burned"
          value={formatNumber(workoutStats.totalCalories)}
          icon={Flame}
          trend="up"
          trendValue={`Avg: ${formatNumber(workoutStats.avgCalories)}`}
          className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900"
        />
        <MetricCard
          title="Active Goals"
          value={goalProgress.filter(g => g.status === 'active').length.toString()}
          icon={Target}
          trend="stable"
          trendValue={`${goalProgress.filter(g => g.status === 'completed').length} completed`}
          className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900"
        />
      </div>

      {/* Body Composition Trends */}
      {trends.weight && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Body Composition Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Weight</span>
                  <div className={cn("flex items-center gap-1", getTrendColor(trends.weight.trend, false))}>
                    {React.createElement(getTrendIcon(trends.weight.trend), { className: "h-4 w-4" })}
                    <span className="text-sm">
                      {trends.weight.value > 0 ? '+' : ''}{formatWeight(trends.weight.value)}
                    </span>
                  </div>
                </div>
                <div className="text-2xl font-bold">
                  {formatWeight(progressData[progressData.length - 1]?.weight || 0)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {trends.weight.percentage.toFixed(1)}% change
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Body Fat</span>
                  <div className={cn("flex items-center gap-1", getTrendColor(trends.bodyFat.trend, false))}>
                    {React.createElement(getTrendIcon(trends.bodyFat.trend), { className: "h-4 w-4" })}
                    <span className="text-sm">
                      {trends.bodyFat.value > 0 ? '+' : ''}{trends.bodyFat.value.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <div className="text-2xl font-bold">
                  {(progressData[progressData.length - 1]?.bodyFat || 0).toFixed(1)}%
                </div>
                <div className="text-xs text-muted-foreground">
                  {trends.bodyFat.percentage.toFixed(1)}% change
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Muscle Mass</span>
                  <div className={cn("flex items-center gap-1", getTrendColor(trends.muscleMass.trend, true))}>
                    {React.createElement(getTrendIcon(trends.muscleMass.trend), { className: "h-4 w-4" })}
                    <span className="text-sm">
                      {trends.muscleMass.value > 0 ? '+' : ''}{formatWeight(trends.muscleMass.value)}
                    </span>
                  </div>
                </div>
                <div className="text-2xl font-bold">
                  {formatWeight(progressData[progressData.length - 1]?.muscleMass || 0)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {trends.muscleMass.percentage.toFixed(1)}% change
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Progress Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Progress Charts
              </CardTitle>
              <div className="flex gap-2">
                <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weight">Weight</SelectItem>
                    <SelectItem value="bodyFat">Body Fat</SelectItem>
                    <SelectItem value="muscleMass">Muscle Mass</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={chartType} onValueChange={setChartType}>
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="line">Line</SelectItem>
                    <SelectItem value="area">Area</SelectItem>
                    <SelectItem value="bar">Bar</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ProgressChart
              data={progressData}
              metric={selectedMetric}
              chartType={chartType}
              timeRange={parseInt(timeRange)}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5" />
              Workout Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(workoutStats.workoutTypes).map(([type, count]) => {
                const percentage = (count / workoutStats.totalWorkouts) * 100;
                const color = {
                  strength: 'bg-blue-500',
                  cardio: 'bg-red-500',
                  flexibility: 'bg-green-500',
                  sports: 'bg-purple-500'
                }[type] || 'bg-gray-500';

                return (
                  <div key={type} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium capitalize">{type}</span>
                      <span className="text-sm text-muted-foreground">
                        {count} workouts ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goals Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Goal Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {goalProgress.slice(0, 4).map((goal) => {
              const progressPercentage = getProgressPercentage(goal.currentValue, goal.targetValue);
              const progressColor = getProgressColor(progressPercentage);
              
              return (
                <div key={goal.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">{goal.title}</h3>
                    <Badge variant={goal.status === 'completed' ? 'default' : 'secondary'}>
                      {goal.status}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{progressPercentage.toFixed(1)}%</span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{goal.currentValue} {goal.unit}</span>
                      <span>{goal.targetValue} {goal.unit}</span>
                    </div>
                  </div>
                  {goal.deadline && (
                    <div className="text-xs text-muted-foreground">
                      Due: {formatDate(goal.deadline)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Personal Records */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Personal Records
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {personalRecords.map((record, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-sm">{record.exercise}</h3>
                  <Award className="h-4 w-4 text-yellow-500" />
                </div>
                <div className="text-2xl font-bold">
                  {record.weight ? formatWeight(record.weight) : record.time}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-green-600 font-medium">{record.improvement}</span>
                  <span className="text-muted-foreground">{formatDate(record.date)}</span>
                </div>
              </div>
            ))}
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
        <CardContent>
          <div className="space-y-4">
            {[
              {
                title: "Consistency Champion",
                description: "Completed 7 workouts in a row",
                date: "2024-01-22",
                icon: CheckCircle,
                color: "text-green-500"
              },
              {
                title: "Strength Milestone",
                description: "Deadlifted 275 lbs - new personal record!",
                date: "2024-01-18",
                icon: Dumbbell,
                color: "text-blue-500"
              },
              {
                title: "Endurance Beast",
                description: "Ran 5K under 23 minutes",
                date: "2024-01-20",
                icon: Heart,
                color: "text-red-500"
              },
              {
                title: "Goal Crusher",
                description: "Completed monthly workout goal",
                date: "2024-01-15",
                icon: Target,
                color: "text-purple-500"
              }
            ].map((achievement, index) => (
              <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                <div className={cn("p-2 rounded-full bg-gray-100 dark:bg-gray-800", achievement.color)}>
                  <achievement.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
                <div className="text-xs text-muted-foreground">
                  {formatDate(achievement.date)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}