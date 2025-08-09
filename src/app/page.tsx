import { Suspense } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import MetricCard from '@/components/MetricCard';
import ProgressChart from '@/components/ProgressChart';
import GoalTracker from '@/components/GoalTracker';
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
  BarChart3
} from 'lucide-react';
import { 
  getFitnessMetrics, 
  getRecentWorkouts, 
  SAMPLE_GOALS,
  SAMPLE_USER_DATA 
} from '@/lib/fitness-data';
import { 
  formatDate, 
  formatDuration, 
  getTimeBasedGreeting,
  getProgressPercentage 
} from '@/lib/utils';

export default function HomePage() {
  const metrics = getFitnessMetrics();
  const recentWorkouts = getRecentWorkouts(3);
  const activeGoals = SAMPLE_GOALS.filter(goal => goal.status === 'active').slice(0, 3);
  const greeting = getTimeBasedGreeting();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              {greeting}, {SAMPLE_USER_DATA.name}!
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Track your fitness journey, achieve your goals, and transform your life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                <Link href="/workouts">
                  <Plus className="mr-2 h-5 w-5" />
                  Log Workout
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link href="/dashboard">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  View Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Workouts This Week"
            value={metrics.weeklyWorkouts.toString()}
            change={`+${metrics.weeklyWorkouts - 3} from last week`}
            trend="up"
            icon={Activity}
            className="bg-white shadow-lg"
          />
          <MetricCard
            title="Calories Burned"
            value={metrics.totalCalories.toLocaleString()}
            change="+12% from last week"
            trend="up"
            icon={Zap}
            className="bg-white shadow-lg"
          />
          <MetricCard
            title="Active Goals"
            value={activeGoals.length.toString()}
            change={`${activeGoals.filter(g => getProgressPercentage(g.currentValue, g.targetValue) > 75).length} near completion`}
            trend="up"
            icon={Target}
            className="bg-white shadow-lg"
          />
          <MetricCard
            title="Streak"
            value={`${metrics.currentStreak} days`}
            change="Keep it up!"
            trend="up"
            icon={Award}
            className="bg-white shadow-lg"
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Workouts */}
            <Card className="shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-blue-600" />
                  Recent Workouts
                </CardTitle>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/workouts">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                {recentWorkouts.length > 0 ? (
                  <div className="space-y-4">
                    {recentWorkouts.map((workout) => (
                      <div key={workout.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-full">
                            <Dumbbell className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">{workout.name}</h4>
                            <p className="text-sm text-gray-600">
                              {formatDate(new Date(workout.date))} • {formatDuration(workout.duration)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-orange-600">{workout.caloriesBurned} cal</p>
                          <Badge variant="secondary" className="text-xs">
                            {workout.exercises.length} exercises
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No recent workouts found</p>
                    <Button asChild>
                      <Link href="/workouts">
                        <Plus className="mr-2 h-4 w-4" />
                        Log Your First Workout
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Progress Chart Preview */}
            <Card className="shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Progress Overview
                </CardTitle>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/progress">
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <Suspense fallback={<div className="h-64 bg-gray-100 rounded-lg animate-pulse" />}>
                  <ProgressChart 
                    timeRange="week" 
                    metric="workouts" 
                    chartType="line"
                    className="h-64"
                  />
                </Suspense>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Active Goals */}
            <Card className="shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-purple-600" />
                  Active Goals
                </CardTitle>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/goals">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                {activeGoals.length > 0 ? (
                  <div className="space-y-4">
                    {activeGoals.map((goal) => {
                      const progress = getProgressPercentage(goal.currentValue, goal.targetValue);
                      return (
                        <div key={goal.id} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm">{goal.title}</h4>
                            <span className="text-sm text-gray-600">{progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${Math.min(progress, 100)}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-600">
                            {goal.currentValue} / {goal.targetValue} {goal.unit}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <Target className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-3">No active goals</p>
                    <Button asChild size="sm">
                      <Link href="/goals">
                        <Plus className="mr-2 h-3 w-3" />
                        Set Goals
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild className="w-full justify-start" variant="outline">
                  <Link href="/workouts">
                    <Plus className="mr-2 h-4 w-4" />
                    Log New Workout
                  </Link>
                </Button>
                <Button asChild className="w-full justify-start" variant="outline">
                  <Link href="/exercises">
                    <Dumbbell className="mr-2 h-4 w-4" />
                    Browse Exercises
                  </Link>
                </Button>
                <Button asChild className="w-full justify-start" variant="outline">
                  <Link href="/goals">
                    <Target className="mr-2 h-4 w-4" />
                    Set New Goal
                  </Link>
                </Button>
                <Button asChild className="w-full justify-start" variant="outline">
                  <Link href="/profile">
                    <Heart className="mr-2 h-4 w-4" />
                    Update Profile
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Today's Schedule */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Today's Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <div>
                      <p className="font-medium text-sm">Morning Cardio</p>
                      <p className="text-xs text-gray-600">7:00 AM - 8:00 AM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <Dumbbell className="h-4 w-4 text-purple-600" />
                    <div>
                      <p className="font-medium text-sm">Strength Training</p>
                      <p className="text-xs text-gray-600">6:00 PM - 7:30 PM</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need to Reach Your Goals
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive fitness tracking with powerful analytics and personalized insights.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                  <Activity className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Workout Tracking</h3>
                <p className="text-gray-600 mb-4">
                  Log and track your workouts with detailed exercise data and progress monitoring.
                </p>
                <Button asChild variant="outline">
                  <Link href="/workouts">Explore Workouts</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-4">
                  <Target className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Goal Setting</h3>
                <p className="text-gray-600 mb-4">
                  Set personalized fitness goals and track your progress with visual analytics.
                </p>
                <Button asChild variant="outline">
                  <Link href="/goals">Set Goals</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-6">
                <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Progress Analytics</h3>
                <p className="text-gray-600 mb-4">
                  Visualize your fitness journey with comprehensive charts and statistics.
                </p>
                <Button asChild variant="outline">
                  <Link href="/progress">View Progress</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}