'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { MetricCard } from '@/components/MetricCard';
import { ProgressChart } from '@/components/ProgressChart';
import { 
  User, 
  Edit, 
  Save, 
  X, 
  Camera, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Target, 
  Activity, 
  Heart, 
  Dumbbell, 
  Trophy, 
  Settings, 
  Bell, 
  Shield, 
  Smartphone, 
  Moon, 
  Sun, 
  Globe, 
  Lock, 
  Eye, 
  EyeOff,
  CheckCircle,
  AlertCircle,
  Info,
  Zap,
  Clock,
  Award,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { cn, formatDate, formatNumber, calculateBMI, getBMICategory, isValidEmail, getProgressPercentage, getProgressColor } from '@/lib/utils';
import { SAMPLE_USER_DATA, getFitnessMetrics, SAMPLE_GOALS, SAMPLE_WORKOUT_HISTORY } from '@/lib/fitness-data';

interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  height: number; // cm
  weight: number; // kg
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  fitnessGoals: string[];
  bio: string;
  location: string;
  joinDate: string;
  avatar?: string;
  preferences: {
    units: 'metric' | 'imperial';
    theme: 'light' | 'dark' | 'system';
    notifications: {
      workoutReminders: boolean;
      goalDeadlines: boolean;
      achievements: boolean;
      weeklyReports: boolean;
    };
    privacy: {
      profileVisibility: 'public' | 'friends' | 'private';
      showStats: boolean;
      showWorkouts: boolean;
    };
  };
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string;
  category: 'workout' | 'goal' | 'streak' | 'milestone';
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showPassword, setShowPassword] = useState(false);
  
  // Initialize with sample data
  const [profile, setProfile] = useState<UserProfile>({
    id: SAMPLE_USER_DATA.id,
    firstName: SAMPLE_USER_DATA.name.split(' ')[0],
    lastName: SAMPLE_USER_DATA.name.split(' ')[1] || '',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-05-15',
    gender: 'male',
    height: SAMPLE_USER_DATA.height,
    weight: SAMPLE_USER_DATA.weight,
    activityLevel: 'moderately_active',
    fitnessGoals: ['Weight Loss', 'Muscle Gain', 'Endurance'],
    bio: 'Passionate fitness enthusiast focused on building strength and maintaining a healthy lifestyle. Love trying new workout routines and challenging myself with progressive goals.',
    location: 'San Francisco, CA',
    joinDate: '2023-01-15',
    preferences: {
      units: 'metric',
      theme: 'system',
      notifications: {
        workoutReminders: true,
        goalDeadlines: true,
        achievements: true,
        weeklyReports: false,
      },
      privacy: {
        profileVisibility: 'public',
        showStats: true,
        showWorkouts: true,
      },
    },
  });

  const [editForm, setEditForm] = useState(profile);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Sample achievements
  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'First Workout',
      description: 'Completed your first workout session',
      icon: 'trophy',
      unlockedAt: '2023-01-16',
      category: 'milestone',
    },
    {
      id: '2',
      title: '7-Day Streak',
      description: 'Worked out for 7 consecutive days',
      icon: 'flame',
      unlockedAt: '2023-01-22',
      category: 'streak',
    },
    {
      id: '3',
      title: 'Goal Achiever',
      description: 'Completed your first fitness goal',
      icon: 'target',
      unlockedAt: '2023-02-01',
      category: 'goal',
    },
    {
      id: '4',
      title: 'Strength Builder',
      description: 'Increased bench press by 20kg',
      icon: 'dumbbell',
      unlockedAt: '2023-02-15',
      category: 'workout',
    },
  ];

  const metrics = getFitnessMetrics();
  const bmi = calculateBMI(profile.weight, profile.height);
  const bmiCategory = getBMICategory(bmi);

  const handleSave = () => {
    if (!isValidEmail(editForm.email)) {
      alert('Please enter a valid email address');
      return;
    }
    
    setProfile(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm(profile);
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    
    if (passwordForm.newPassword.length < 8) {
      alert('Password must be at least 8 characters long');
      return;
    }
    
    // In a real app, this would make an API call
    alert('Password updated successfully');
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  const getActivityLevelLabel = (level: string) => {
    const labels = {
      sedentary: 'Sedentary (Little to no exercise)',
      lightly_active: 'Lightly Active (Light exercise 1-3 days/week)',
      moderately_active: 'Moderately Active (Moderate exercise 3-5 days/week)',
      very_active: 'Very Active (Hard exercise 6-7 days/week)',
      extremely_active: 'Extremely Active (Very hard exercise, physical job)',
    };
    return labels[level as keyof typeof labels] || level;
  };

  const getAchievementIcon = (iconName: string) => {
    const icons = {
      trophy: Trophy,
      flame: Zap,
      target: Target,
      dumbbell: Dumbbell,
    };
    return icons[iconName as keyof typeof icons] || Trophy;
  };

  const profileStats = useMemo(() => {
    const totalWorkouts = SAMPLE_WORKOUT_HISTORY.length;
    const totalDuration = SAMPLE_WORKOUT_HISTORY.reduce((sum, workout) => sum + workout.duration, 0);
    const totalCalories = SAMPLE_WORKOUT_HISTORY.reduce((sum, workout) => sum + workout.caloriesBurned, 0);
    const completedGoals = SAMPLE_GOALS.filter(goal => goal.status === 'completed').length;
    
    return {
      totalWorkouts,
      totalDuration,
      totalCalories,
      completedGoals,
      memberSince: formatDate(profile.joinDate),
      achievementsCount: achievements.length,
    };
  }, [profile.joinDate]);

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)} className="gap-2">
            <Edit className="h-4 w-4" />
            Edit Profile
          </Button>
        )}
        {isEditing && (
          <div className="flex gap-2">
            <Button onClick={handleSave} className="gap-2">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
            <Button variant="outline" onClick={handleCancel} className="gap-2">
              <X className="h-4 w-4" />
              Cancel
            </Button>
          </div>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="fitness">Fitness Profile</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Profile Card */}
            <Card className="md:col-span-2 lg:col-span-1">
              <CardHeader className="text-center">
                <div className="relative mx-auto w-24 h-24 mb-4">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                    {profile.firstName[0]}{profile.lastName[0]}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                <CardTitle>{profile.firstName} {profile.lastName}</CardTitle>
                <p className="text-muted-foreground">{profile.location}</p>
                <div className="flex justify-center gap-2 mt-2">
                  {profile.fitnessGoals.slice(0, 2).map((goal) => (
                    <Badge key={goal} variant="secondary">{goal}</Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Member since {profileStats.memberSince}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    <span>{getActivityLevelLabel(profile.activityLevel).split(' ')[0]} {getActivityLevelLabel(profile.activityLevel).split(' ')[1]}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Cards */}
            <MetricCard
              title="Total Workouts"
              value={profileStats.totalWorkouts.toString()}
              icon={Dumbbell}
              trend={{ value: 12, isPositive: true }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900"
            />
            
            <MetricCard
              title="Total Hours"
              value={Math.round(profileStats.totalDuration / 60).toString()}
              icon={Clock}
              trend={{ value: 8, isPositive: true }}
              className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900"
            />

            <MetricCard
              title="Calories Burned"
              value={formatNumber(profileStats.totalCalories)}
              icon={Zap}
              trend={{ value: 15, isPositive: true }}
              className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900"
            />

            <MetricCard
              title="Goals Completed"
              value={profileStats.completedGoals.toString()}
              icon={Target}
              trend={{ value: 2, isPositive: true }}
              className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900"
            />

            <MetricCard
              title="Achievements"
              value={profileStats.achievementsCount.toString()}
              icon={Trophy}
              trend={{ value: 1, isPositive: true }}
              className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900"
            />
          </div>

          {/* Health Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Health Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>BMI</Label>
                  <div className="text-2xl font-bold">{bmi.toFixed(1)}</div>
                  <Badge variant={bmiCategory === 'Normal' ? 'default' : 'secondary'}>
                    {bmiCategory}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <Label>Weight</Label>
                  <div className="text-2xl font-bold">{profile.weight} kg</div>
                  <p className="text-sm text-muted-foreground">Current weight</p>
                </div>
                <div className="space-y-2">
                  <Label>Height</Label>
                  <div className="text-2xl font-bold">{profile.height} cm</div>
                  <p className="text-sm text-muted-foreground">Height</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Activity Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ProgressChart 
                timeRange="30d"
                chartType="area"
                showGoals={true}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Personal Info Tab */}
        <TabsContent value="personal" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <p className="text-muted-foreground">Update your personal details</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={isEditing ? editForm.firstName : profile.firstName}
                    onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={isEditing ? editForm.lastName : profile.lastName}
                    onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={isEditing ? editForm.email : profile.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={isEditing ? editForm.phone : profile.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={isEditing ? editForm.dateOfBirth : profile.dateOfBirth}
                    onChange={(e) => setEditForm({ ...editForm, dateOfBirth: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select
                    value={isEditing ? editForm.gender : profile.gender}
                    onValueChange={(value) => setEditForm({ ...editForm, gender: value as any })}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={isEditing ? editForm.location : profile.location}
                  onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={isEditing ? editForm.bio : profile.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  disabled={!isEditing}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* Password Change */}
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <p className="text-muted-foreground">Update your account password</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <div className="relative">
                  <Input
                    id="currentPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                />
              </div>

              <Button onClick={handlePasswordChange} className="gap-2">
                <Lock className="h-4 w-4" />
                Update Password
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Fitness Profile Tab */}
        <TabsContent value="fitness" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Fitness Profile</CardTitle>
              <p className="text-muted-foreground">Configure your fitness preferences and goals</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={isEditing ? editForm.height : profile.height}
                    onChange={(e) => setEditForm({ ...editForm, height: parseInt(e.target.value) || 0 })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={isEditing ? editForm.weight : profile.weight}
                    onChange={(e) => setEditForm({ ...editForm, weight: parseInt(e.target.value) || 0 })}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="activityLevel">Activity Level</Label>
                <Select
                  value={isEditing ? editForm.activityLevel : profile.activityLevel}
                  onValueChange={(value) => setEditForm({ ...editForm, activityLevel: value as any })}
                  disabled={!isEditing}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentary</SelectItem>
                    <SelectItem value="lightly_active">Lightly Active</SelectItem>
                    <SelectItem value="moderately_active">Moderately Active</SelectItem>
                    <SelectItem value="very_active">Very Active</SelectItem>
                    <SelectItem value="extremely_active">Extremely Active</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">
                  {getActivityLevelLabel(isEditing ? editForm.activityLevel : profile.activityLevel)}
                </p>
              </div>

              <div className="space-y-2">
                <Label>Fitness Goals</Label>
                <div className="flex flex-wrap gap-2">
                  {['Weight Loss', 'Muscle Gain', 'Endurance', 'Strength', 'Flexibility', 'General Health'].map((goal) => {
                    const isSelected = (isEditing ? editForm.fitnessGoals : profile.fitnessGoals).includes(goal);
                    return (
                      <Badge
                        key={goal}
                        variant={isSelected ? 'default' : 'outline'}
                        className={cn(
                          'cursor-pointer',
                          isEditing && 'hover:bg-primary hover:text-primary-foreground',
                          !isEditing && 'cursor-default'
                        )}
                        onClick={() => {
                          if (!isEditing) return;
                          const goals = editForm.fitnessGoals;
                          if (isSelected) {
                            setEditForm({
                              ...editForm,
                              fitnessGoals: goals.filter(g => g !== goal)
                            });
                          } else {
                            setEditForm({
                              ...editForm,
                              fitnessGoals: [...goals, goal]
                            });
                          }
                        }}
                      >
                        {goal}
                      </Badge>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Health Metrics Detail */}
          <Card>
            <CardHeader>
              <CardTitle>Health Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <Label>Body Mass Index (BMI)</Label>
                    <div className="mt-2 p-4 rounded-lg bg-muted">
                      <div className="text-3xl font-bold">{bmi.toFixed(1)}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={bmiCategory === 'Normal' ? 'default' : 'secondary'}>
                          {bmiCategory}
                        </Badge>
                        {bmiCategory === 'Normal' ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-yellow-500" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label>BMI Categories</Label>
                    <div className="mt-2 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Underweight</span>
                        <span className="text-muted-foreground">&lt; 18.5</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Normal</span>
                        <span className="text-muted-foreground">18.5 - 24.9</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Overweight</span>
                        <span className="text-muted-foreground">25.0 - 29.9</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Obese</span>
                        <span className="text-muted-foreground">&gt; 30.0</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Achievements
              </CardTitle>
              <p className="text-muted-foreground">Your fitness milestones and accomplishments</p>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {achievements.map((achievement) => {
                  const IconComponent = getAchievementIcon(achievement.icon);
                  return (
                    <Card key={achievement.id} className="relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-yellow-400 to-yellow-600 rounded-bl-full flex items-start justify-end p-2">
                        <Trophy className="h-4 w-4 text-white" />
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <IconComponent className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold">{achievement.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              {achievement.description}
                            </p>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {achievement.category}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {formatDate(achievement.unlockedAt)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Achievement Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Achievement Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>30-Day Streak</span>
                    <span>15/30 days</span>
                  </div>
                  <Progress value={50} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>100 Workouts</span>
                    <span>67/100 workouts</span>
                  </div>
                  <Progress value={67} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Marathon Distance</span>
                    <span>28.5/42.2 km</span>
                  </div>
                  <Progress value={67} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          {/* Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Units</Label>
                <Select
                  value={profile.preferences.units}
                  onValueChange={(value) => setProfile({
                    ...profile,
                    preferences: { ...profile.preferences, units: value as any }
                  })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="metric">Metric (kg, cm)</SelectItem>
                    <SelectItem value="imperial">Imperial (lbs, ft)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Theme</Label>
                <Select
                  value={profile.preferences.theme}
                  onValueChange={(value) => setProfile({
                    ...profile,
                    preferences: { ...profile.preferences, theme: value as any }
                  })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(profile.preferences.notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <Label className="capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      {key === 'workoutReminders' && 'Get reminded about your scheduled workouts'}
                      {key === 'goalDeadlines' && 'Notifications when goal deadlines approach'}
                      {key === 'achievements' && 'Celebrate when you unlock achievements'}
                      {key === 'weeklyReports' && 'Weekly summary of your fitness progress'}
                    </p>
                  </div>
                  <Button
                    variant={value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setProfile({
                      ...profile,
                      preferences: {
                        ...profile.preferences,
                        notifications: {
                          ...profile.preferences.notifications,
                          [key]: !value
                        }
                      }
                    })}
                  >
                    {value ? 'On' : 'Off'}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Privacy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Profile Visibility</Label>
                <Select
                  value={profile.preferences.privacy.profileVisibility}
                  onValueChange={(value) => setProfile({
                    ...profile,
                    preferences: {
                      ...profile.preferences,
                      privacy: {
                        ...profile.preferences.privacy,
                        profileVisibility: value as any
                      }
                    }
                  })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="friends">Friends Only</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Statistics</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow others to see your workout statistics
                  </p>
                </div>
                <Button
                  variant={profile.preferences.privacy.showStats ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setProfile({
                    ...profile,
                    preferences: {
                      ...profile.preferences,
                      privacy: {
                        ...profile.preferences.privacy,
                        showStats: !profile.preferences.privacy.showStats
                      }
                    }
                  })}
                >
                  {profile.preferences.privacy.showStats ? 'On' : 'Off'}
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Show Workouts</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow others to see your workout history
                  </p>
                </div>
                <Button
                  variant={profile.preferences.privacy.showWorkouts ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setProfile({
                    ...profile,
                    preferences: {
                      ...profile.preferences,
                      privacy: {
                        ...profile.preferences.privacy,
                        showWorkouts: !profile.preferences.privacy.showWorkouts
                      }
                    }
                  })}
                >
                  {profile.preferences.privacy.showWorkouts ? 'On' : 'Off'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-destructive rounded-lg">
                <div>
                  <Label className="text-destructive">Delete Account</Label>
                  <p className="text-sm text-muted-foreground">
                    Permanently delete your account and all associated data
                  </p>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="destructive" size="sm">
                      Delete Account
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Are you absolutely sure?</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        This action cannot be undone. This will permanently delete your account
                        and remove your data from our servers.
                      </p>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline">Cancel</Button>
                        <Button variant="destructive">Delete Account</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}