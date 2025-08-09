'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Calendar, 
  Activity, 
  Zap, 
  Clock,
  Award,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react';
import { cn, formatNumber, getProgressColor } from '@/lib/utils';
import { SAMPLE_PROGRESS_DATA, SAMPLE_WORKOUT_HISTORY, SAMPLE_GOALS } from '@/lib/fitness-data';

interface ProgressChartProps {
  className?: string;
  timeRange?: '7d' | '30d' | '90d' | '1y';
  onTimeRangeChange?: (range: '7d' | '30d' | '90d' | '1y') => void;
}

interface ChartDataPoint {
  date: string;
  weight?: number;
  bodyFat?: number;
  muscle?: number;
  workouts?: number;
  calories?: number;
  duration?: number;
  distance?: number;
}

interface GoalProgressData {
  name: string;
  current: number;
  target: number;
  progress: number;
  color: string;
}

export default function ProgressChart({ 
  className, 
  timeRange = '30d',
  onTimeRangeChange 
}: ProgressChartProps) {
  // Process data based on time range
  const chartData = useMemo(() => {
    const now = new Date();
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365;
    const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

    // Generate sample data points
    const data: ChartDataPoint[] = [];
    for (let i = 0; i < days; i++) {
      const date = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      
      // Find workouts for this date
      const dayWorkouts = SAMPLE_WORKOUT_HISTORY.filter(w => 
        w.date.split('T')[0] === dateStr
      );

      data.push({
        date: dateStr,
        weight: 75 + Math.sin(i * 0.1) * 2 + Math.random() * 0.5,
        bodyFat: 15 + Math.sin(i * 0.05) * 1 + Math.random() * 0.3,
        muscle: 45 + Math.sin(i * 0.08) * 1.5 + Math.random() * 0.4,
        workouts: dayWorkouts.length,
        calories: dayWorkouts.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0),
        duration: dayWorkouts.reduce((sum, w) => sum + w.duration, 0),
        distance: dayWorkouts.reduce((sum, w) => sum + (w.distance || 0), 0)
      });
    }

    return data;
  }, [timeRange]);

  // Goal progress data
  const goalProgressData: GoalProgressData[] = useMemo(() => {
    return SAMPLE_GOALS.map(goal => {
      const progress = (goal.current / goal.target) * 100;
      return {
        name: goal.title,
        current: goal.current,
        target: goal.target,
        progress: Math.min(progress, 100),
        color: getProgressColor(progress)
      };
    });
  }, []);

  // Workout distribution data
  const workoutDistribution = useMemo(() => {
    const distribution = SAMPLE_WORKOUT_HISTORY.reduce((acc, workout) => {
      const type = workout.type;
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1'];
    
    return Object.entries(distribution).map(([type, count], index) => ({
      name: type.charAt(0).toUpperCase() + type.slice(1),
      value: count,
      color: colors[index % colors.length]
    }));
  }, []);

  // Calculate trends
  const calculateTrend = (data: ChartDataPoint[], key: keyof ChartDataPoint) => {
    const values = data.map(d => d[key] as number).filter(v => v !== undefined);
    if (values.length < 2) return { trend: 0, isPositive: true };
    
    const recent = values.slice(-7).reduce((a, b) => a + b, 0) / 7;
    const previous = values.slice(-14, -7).reduce((a, b) => a + b, 0) / 7;
    const trend = ((recent - previous) / previous) * 100;
    
    return { trend: Math.abs(trend), isPositive: trend >= 0 };
  };

  const weightTrend = calculateTrend(chartData, 'weight');
  const workoutTrend = calculateTrend(chartData, 'workouts');
  const caloriesTrend = calculateTrend(chartData, 'calories');

  const formatXAxisDate = (dateStr: string) => {
    const date = new Date(dateStr);
    if (timeRange === '7d') {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else if (timeRange === '30d') {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } else {
      return date.toLocaleDateString('en-US', { month: 'short' });
    }
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header with time range selector */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Progress Overview</h2>
          <p className="text-muted-foreground">Track your fitness journey over time</p>
        </div>
        <Select value={timeRange} onValueChange={onTimeRangeChange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">7 Days</SelectItem>
            <SelectItem value="30d">30 Days</SelectItem>
            <SelectItem value="90d">90 Days</SelectItem>
            <SelectItem value="1y">1 Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Weight Trend</p>
                <p className="text-2xl font-bold">
                  {chartData[chartData.length - 1]?.weight?.toFixed(1) || 0} kg
                </p>
              </div>
              <div className="flex items-center space-x-1">
                {weightTrend.isPositive ? (
                  <TrendingUp className="h-4 w-4 text-green-500" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
                <span className={cn(
                  "text-sm font-medium",
                  weightTrend.isPositive ? "text-green-500" : "text-red-500"
                )}>
                  {weightTrend.trend.toFixed(1)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Weekly Workouts</p>
                <p className="text-2xl font-bold">
                  {chartData.slice(-7).reduce((sum, d) => sum + (d.workouts || 0), 0)}
                </p>
              </div>
              <div className="flex items-center space-x-1">
                {workoutTrend.isPositive ? (
                  <TrendingUp className="h-4 w-4 text-green-500" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
                <span className={cn(
                  "text-sm font-medium",
                  workoutTrend.isPositive ? "text-green-500" : "text-red-500"
                )}>
                  {workoutTrend.trend.toFixed(1)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Calories/Day</p>
                <p className="text-2xl font-bold">
                  {Math.round(chartData.reduce((sum, d) => sum + (d.calories || 0), 0) / chartData.length)}
                </p>
              </div>
              <div className="flex items-center space-x-1">
                {caloriesTrend.isPositive ? (
                  <TrendingUp className="h-4 w-4 text-green-500" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-500" />
                )}
                <span className={cn(
                  "text-sm font-medium",
                  caloriesTrend.isPositive ? "text-green-500" : "text-red-500"
                )}>
                  {caloriesTrend.trend.toFixed(1)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Tabs */}
      <Tabs defaultValue="body-metrics" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="body-metrics" className="flex items-center gap-2">
            <LineChartIcon className="h-4 w-4" />
            Body Metrics
          </TabsTrigger>
          <TabsTrigger value="workout-activity" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Activity
          </TabsTrigger>
          <TabsTrigger value="goals" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Goals
          </TabsTrigger>
          <TabsTrigger value="distribution" className="flex items-center gap-2">
            <PieChartIcon className="h-4 w-4" />
            Distribution
          </TabsTrigger>
        </TabsList>

        <TabsContent value="body-metrics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Body Composition Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={formatXAxisDate}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    labelFormatter={(value) => new Date(value).toLocaleDateString()}
                    formatter={(value: number, name: string) => [
                      `${value.toFixed(1)} ${name === 'weight' ? 'kg' : '%'}`,
                      name.charAt(0).toUpperCase() + name.slice(1)
                    ]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#8884d8" 
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    name="Weight"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="bodyFat" 
                    stroke="#82ca9d" 
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    name="Body Fat"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="muscle" 
                    stroke="#ffc658" 
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    name="Muscle Mass"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workout-activity" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Daily Workouts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={formatXAxisDate}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      labelFormatter={(value) => new Date(value).toLocaleDateString()}
                      formatter={(value: number) => [value, 'Workouts']}
                    />
                    <Bar dataKey="workouts" fill="#8884d8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Calories Burned
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={formatXAxisDate}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      labelFormatter={(value) => new Date(value).toLocaleDateString()}
                      formatter={(value: number) => [value, 'Calories']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="calories" 
                      stroke="#82ca9d" 
                      fill="#82ca9d" 
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="goals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Goal Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {goalProgressData.map((goal, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{goal.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {formatNumber(goal.current)} / {formatNumber(goal.target)}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <Progress value={goal.progress} className="h-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{goal.progress.toFixed(1)}% complete</span>
                      <Badge 
                        variant={goal.progress >= 100 ? "default" : "secondary"}
                        className={cn(
                          goal.progress >= 100 && "bg-green-500 hover:bg-green-600"
                        )}
                      >
                        {goal.progress >= 100 ? "Completed" : "In Progress"}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="distribution" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChartIcon className="h-5 w-5" />
                Workout Type Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={workoutDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {workoutDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => [value, 'Workouts']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}