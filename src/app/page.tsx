"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  Bell,
  Activity,
  Droplets,
  Moon,
  Brain,
  Apple,
  Coffee,
  Utensils,
  UtensilsCrossed,
  Flame,
  AlertCircle,
  Sparkles,
  Search,
  ScanLine,
  MessageSquare,
  MapPin,
  TrendingUp,
  Target,
  ArrowRight,
  Clock,
  CheckCircle2,
  X,
  BotMessageSquare,
} from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, XAxis, Tooltip } from "recharts";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

// --- Mock Data ---
const weeklyTrend = [
  { day: "Mon", score: 72 },
  { day: "Tue", score: 75 },
  { day: "Wed", score: 68 },
  { day: "Thu", score: 82 },
  { day: "Fri", score: 85 },
  { day: "Sat", score: 88 },
  { day: "Sun", score: 92 },
];

const habitHeatmap = Array.from({ length: 28 }).map((_, i) => ({
  id: i,
  level: (i * 13 + 7) % 4, // 0-3 scale, deterministic to prevent hydration errors
}));

// --- Animation Variants ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
};

export default function PremiumHomepage() {
  const { 
    showAiChat, 
    toggleAiChat, 
    setAiChat, 
    notifications, 
    markAllRead, 
    markAsRead, 
    removeNotification 
  } = useAppStore();

  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Helper to get notification icon
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert': return <AlertCircle className="w-4 h-4" />;
      case 'tip': return <Apple className="w-4 h-4" />;
      case 'update': return <TrendingUp className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  // Helper to get notification color
  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'alert': return "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400";
      case 'tip': return "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400";
      case 'update': return "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400";
      default: return "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400";
    }
  };

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24 font-sans text-zinc-900 dark:text-zinc-50">

      {/* Background ambient gradients */}
      <div className="fixed top-0 left-0 right-0 h-96 bg-gradient-to-b from-blue-100/50 via-zinc-50/50 to-zinc-50 dark:from-blue-900/10 dark:via-zinc-950/50 dark:to-zinc-950 -z-10 pointer-events-none" />

      <motion.main
        className="container max-w-lg mx-auto px-4 pt-6 space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 1. Smart Greeting Section */}
        <motion.section variants={itemVariants} className="flex justify-between items-start">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
              Good Morning, Alex.
            </h1>
            <div className="flex items-center text-sm text-blue-600 dark:text-blue-400 font-medium">
              <Sparkles className="w-4 h-4 mr-1.5" />
              <span>You're 12% more consistent this week.</span>
            </div>
          </div>
          <Popover>
            <PopoverTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "relative rounded-full cursor-pointer")}>
              <Bell className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold flex items-center justify-center rounded-full border-2 border-white dark:border-zinc-950">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </PopoverTrigger>
            <PopoverContent
              align="end"
              className="w-80 p-0 border-zinc-200/50 dark:border-zinc-800/50 shadow-2xl overflow-hidden rounded-3xl bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl"
            >
              <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-400/5 dark:to-purple-400/5 p-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Notifications</h3>
                  {unreadCount > 0 && (
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 border-0 h-5 px-1.5 text-[10px]">
                      {unreadCount} New
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-zinc-500 mt-1">
                  {unreadCount === 0 ? "You're all caught up!" : `You have ${unreadCount} unread message${unreadCount > 1 ? 's' : ''}`}
                </p>
              </div>
              <div className="flex flex-col max-h-[300px] overflow-y-auto relative">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-zinc-500">
                    <Bell className="w-8 h-8 mx-auto mb-2 opacity-20" />
                    <p className="text-sm">No notifications</p>
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div 
                      key={n.id} 
                      onClick={() => markAsRead(n.id)}
                      className={cn(
                        "p-4 border-b border-zinc-100 dark:border-zinc-800/50 transition-colors flex gap-3 cursor-pointer group relative",
                        !n.isRead ? "bg-blue-50/30 dark:bg-blue-900/10 hover:bg-blue-50/60 dark:hover:bg-blue-900/20" : "hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 opacity-75 hover:opacity-100"
                      )}
                    >
                      {!n.isRead && (
                        <span className="absolute top-4 left-2 w-1.5 h-1.5 bg-blue-500 rounded-full" />
                      )}
                      <div className={cn("p-2 rounded-full h-fit mt-0.5 ml-1 shrink-0", getNotificationColor(n.type))}>
                        {getNotificationIcon(n.type)}
                      </div>
                      <div className="flex-1 pr-4">
                        <h4 className={cn("text-sm text-zinc-900 dark:text-zinc-100", !n.isRead ? "font-bold" : "font-semibold")}>
                          {n.title}
                        </h4>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">{n.description}</p>
                        <span className="text-[10px] text-zinc-400 mt-2 block">{n.time}</span>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6 absolute top-3 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-zinc-400 hover:text-red-500"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeNotification(n.id);
                        }}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
              <div className="p-2 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
                <Button 
                  variant="ghost" 
                  className="w-full text-xs text-blue-600 dark:text-blue-400 h-8"
                  onClick={markAllRead}
                  disabled={unreadCount === 0}
                >
                  Mark all as read
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </motion.section>

        {/* 2. Main Health Score Card */}
        <motion.section variants={itemVariants}>
          <Card className="border-0 shadow-xl shadow-blue-900/5 dark:shadow-blue-900/10 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl overflow-hidden rounded-3xl">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardDescription className="text-zinc-500 font-medium uppercase tracking-wider text-xs">
                  AI Health Score
                </CardDescription>
                <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-0">
                  <TrendingUp className="w-3 h-3 mr-1" /> +4 points
                </Badge>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-6xl font-bold tracking-tighter text-zinc-900 dark:text-white">84</span>
                <span className="text-lg font-medium text-zinc-500">/ 100</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Mini Indicators */}
              <div className="grid grid-cols-4 gap-2 pt-2">
                <div className="flex flex-col items-center space-y-1.5">
                  <Apple className="w-5 h-5 text-emerald-500" />
                  <span className="text-xs font-medium">88%</span>
                </div>
                <div className="flex flex-col items-center space-y-1.5">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  <span className="text-xs font-medium">60%</span>
                </div>
                <div className="flex flex-col items-center space-y-1.5">
                  <Activity className="w-5 h-5 text-orange-500" />
                  <span className="text-xs font-medium">92%</span>
                </div>
                <div className="flex flex-col items-center space-y-1.5">
                  <Moon className="w-5 h-5 text-indigo-500" />
                  <span className="text-xs font-medium">74%</span>
                </div>
              </div>

              {/* Trend Chart */}
              <div className="h-16 w-full mt-4 -mx-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyTrend}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* 3. Quick Action Buttons */}
        <motion.section variants={itemVariants}>
          <ScrollArea className="w-full whitespace-nowrap -mx-4 px-4 pb-4">
            <div className="flex w-max space-x-3">
              <Button className="rounded-full shadow-md bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 h-12 px-6">
                <ScanLine className="mr-2 w-4 h-4" /> Scan Food
              </Button>
              <Button variant="secondary" className="rounded-full shadow-sm bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300 border-0 h-12 px-6">
                <MessageSquare className="mr-2 w-4 h-4" /> Ask AI Coach
              </Button>
              <Button variant="outline" className="rounded-full shadow-sm bg-white dark:bg-zinc-900 h-12 px-6 border-zinc-200 dark:border-zinc-800">
                <MapPin className="mr-2 w-4 h-4" /> Healthy Near Me
              </Button>
            </div>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
        </motion.section>

        {/* 4. Daily Nutrition Overview */}
        <motion.section variants={itemVariants}>
          <Card className="border-0 shadow-lg shadow-zinc-200/50 dark:shadow-none bg-white dark:bg-zinc-900 rounded-3xl">
            <CardHeader>
              <CardTitle className="text-lg">Daily Nutrition</CardTitle>
              <CardDescription>1,450 / 2,200 kcal consumed</CardDescription>
              <Progress value={65} className="h-2 bg-zinc-100 dark:bg-zinc-800" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                {[
                  { label: "Protein", current: "65g", max: "120g", val: 54, color: "bg-blue-500" },
                  { label: "Carbs", current: "150g", max: "250g", val: 60, color: "bg-emerald-500" },
                  { label: "Fats", current: "45g", max: "70g", val: 64, color: "bg-amber-500" },
                  { label: "Sugar", current: "35g", max: "45g", val: 77, color: "bg-red-500" },
                  { label: "Sodium", current: "1200mg", max: "2300mg", val: 52, color: "bg-purple-500" },
                  { label: "Fiber", current: "12g", max: "30g", val: 40, color: "bg-orange-500" },
                ].map((macro) => (
                  <div key={macro.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-zinc-500">{macro.label}</span>
                      <span className="text-zinc-900 dark:text-zinc-100">{macro.current}</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div className={`h-full ${macro.color} rounded-full`} style={{ width: `${macro.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* 5. AI Smart Insights Section */}
        <motion.section variants={itemVariants}>
          <h2 className="text-lg font-bold tracking-tight mb-4 flex items-center">
            <Brain className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" /> AI Insights
          </h2>
          <div className="space-y-3">
            <Card className="border-0 shadow-md bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl">
              <CardContent className="p-4 flex gap-4">
                <div className="mt-0.5 bg-blue-100 dark:bg-blue-900/40 p-2 rounded-full h-fit text-blue-600 dark:text-blue-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Late Dinner Warning</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">You've been eating dinner past 9 PM for 3 days. This is negatively impacting your Sleep Score.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md bg-orange-50/50 dark:bg-orange-900/10 rounded-2xl">
              <CardContent className="p-4 flex gap-4">
                <div className="mt-0.5 bg-orange-100 dark:bg-orange-900/40 p-2 rounded-full h-fit text-orange-600 dark:text-orange-400">
                  <AlertCircle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Sugar Trend Alert</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Your afternoon snacks are contributing to 60% of your daily sugar. Try swapping the granola bar for mixed nuts today.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.section>

        {/* 6. Meal Timeline Cards */}
        <motion.section variants={itemVariants}>
          <h2 className="text-lg font-bold tracking-tight mb-4 flex items-center">
            <Utensils className="w-5 h-5 mr-2 text-zinc-700 dark:text-zinc-300" /> Today's Meals
          </h2>
          <div className="relative pl-6 space-y-6 before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-200 dark:before:via-zinc-800 before:to-transparent">
            {/* Breakfast */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-white dark:border-zinc-950 bg-emerald-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute -left-[1.35rem]" />
              <Card className="w-full border-0 shadow-sm rounded-2xl relative">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <Coffee className="w-4 h-4 text-zinc-400" />
                      <h4 className="font-semibold text-sm">Breakfast</h4>
                    </div>
                    <span className="text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded-full">320 kcal</span>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300">Oatmeal with berries and black coffee.</p>
                  <div className="mt-3 bg-zinc-50 dark:bg-zinc-800/50 p-2.5 rounded-xl text-xs text-zinc-600 dark:text-zinc-400 flex gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                    <span>Great fiber start. The berries provided excellent antioxidants.</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Lunch */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-white dark:border-zinc-950 bg-blue-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute -left-[1.35rem]" />
              <Card className="w-full border-0 shadow-sm rounded-2xl relative">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <UtensilsCrossed className="w-4 h-4 text-zinc-400" />
                      <h4 className="font-semibold text-sm">Lunch</h4>
                    </div>
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-full">650 kcal</span>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300">Grilled Chicken Caesar Wrap.</p>
                  <div className="mt-3 bg-zinc-50 dark:bg-zinc-800/50 p-2.5 rounded-xl text-xs text-zinc-600 dark:text-zinc-400 flex gap-2">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>Good protein, but the Caesar dressing spiked your sodium intake.</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Empty Slot */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-white dark:border-zinc-950 bg-zinc-200 dark:bg-zinc-800 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute -left-[1.35rem]" />
              <Button variant="outline" className="w-full border-dashed h-16 rounded-2xl text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 bg-transparent">
                + Add Snack or Dinner
              </Button>
            </div>
          </div>
        </motion.section>

        {/* 7. Hydration Tracker */}
        <motion.section variants={itemVariants}>
          <Card className="border-0 shadow-lg shadow-blue-500/5 bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-3xl overflow-hidden relative">
            {/* Water drop background graphic */}
            <Droplets className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
            <CardContent className="p-6">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h3 className="font-semibold opacity-90 text-sm tracking-wider uppercase mb-1">Hydration</h3>
                  <div className="text-3xl font-bold tracking-tight">1.2<span className="text-lg font-normal opacity-80"> / 2.5 L</span></div>
                </div>
                <Button size="icon" variant="secondary" className="rounded-full bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-md">
                  +
                </Button>
              </div>
              <Progress value={48} className="h-2 bg-white/20" />
              <p className="text-xs font-medium mt-3 opacity-90">
                You're slightly behind. Drink a glass of water now to stay on track.
              </p>
            </CardContent>
          </Card>
        </motion.section>

        {/* 8. Habit Analytics */}
        <motion.section variants={itemVariants}>
          <h2 className="text-lg font-bold tracking-tight mb-4 flex items-center">
            <Target className="w-5 h-5 mr-2 text-zinc-700 dark:text-zinc-300" /> Habit Consistency
          </h2>
          <Card className="border-0 shadow-sm rounded-3xl">
            <CardContent className="p-5">
              <div className="flex justify-between items-center mb-4 text-sm font-medium">
                <span className="text-zinc-500">Last 28 Days</span>
                <span className="text-emerald-600 dark:text-emerald-400">82% On Track</span>
              </div>

              {/* Heatmap Grid */}
              <div className="grid grid-cols-7 gap-1.5 mb-4">
                {habitHeatmap.map((day) => (
                  <div
                    key={day.id}
                    className={`aspect-square rounded-sm ${day.level === 0 ? "bg-zinc-100 dark:bg-zinc-800" :
                      day.level === 1 ? "bg-emerald-200 dark:bg-emerald-900/40" :
                        day.level === 2 ? "bg-emerald-400 dark:bg-emerald-600" :
                          "bg-emerald-500 dark:bg-emerald-500"
                      }`}
                  />
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400 flex items-center"><Flame className="w-4 h-4 mr-2 text-orange-500" /> Junk Food Free Streak</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">4 Days</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-600 dark:text-zinc-400 flex items-center"><Moon className="w-4 h-4 mr-2 text-indigo-500" /> Late Night Eating</span>
                  <span className="font-semibold text-red-500">High Frequency</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* 9. Smart Recommendations */}
        <motion.section variants={itemVariants}>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-lg font-bold tracking-tight">For You</h2>
            <Button variant="link" className="text-blue-600 h-auto p-0 text-sm">See all</Button>
          </div>
          <ScrollArea className="w-full whitespace-nowrap -mx-4 px-4 pb-4">
            <div className="flex w-max space-x-4">
              <Card className="w-[240px] shrink-0 border-0 shadow-md rounded-2xl overflow-hidden bg-white dark:bg-zinc-900">
                <div className="h-24 bg-gradient-to-r from-emerald-400 to-teal-500 relative">
                  <Badge className="absolute top-2 left-2 bg-black/30 hover:bg-black/30 border-0 backdrop-blur-md">Dinner Fix</Badge>
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold text-sm">High-Fiber Quinoa Bowl</h4>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">Perfect to balance your carb-heavy lunch.</p>
                </CardContent>
              </Card>

              <Card className="w-[240px] shrink-0 border-0 shadow-md rounded-2xl overflow-hidden bg-white dark:bg-zinc-900">
                <div className="h-24 bg-gradient-to-r from-blue-400 to-indigo-500 relative">
                  <Badge className="absolute top-2 left-2 bg-black/30 hover:bg-black/30 border-0 backdrop-blur-md">Local Choice</Badge>
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold text-sm">Sweetgreen - 0.4 mi</h4>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-2">Their 'Guacamole Greens' matches your macros perfectly.</p>
                </CardContent>
              </Card>
            </div>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
        </motion.section>

        {/* 10. Activity & Wellness */}
        <motion.section variants={itemVariants}>
          <h2 className="text-lg font-bold tracking-tight mb-4 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-zinc-700 dark:text-zinc-300" /> Wellness
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Card className="border-0 shadow-sm rounded-2xl bg-zinc-100 dark:bg-zinc-800/50">
              <CardContent className="p-4 space-y-1">
                <Activity className="w-5 h-5 text-orange-500 mb-2" />
                <div className="text-2xl font-bold">6,420</div>
                <div className="text-xs text-zinc-500 font-medium">Steps Today</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm rounded-2xl bg-zinc-100 dark:bg-zinc-800/50">
              <CardContent className="p-4 space-y-1">
                <Moon className="w-5 h-5 text-indigo-500 mb-2" />
                <div className="text-2xl font-bold">6h 15m</div>
                <div className="text-xs text-zinc-500 font-medium">Sleep Last Night</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm rounded-2xl bg-zinc-100 dark:bg-zinc-800/50">
              <CardContent className="p-4 space-y-1">
                <Flame className="w-5 h-5 text-red-500 mb-2" />
                <div className="text-2xl font-bold">420</div>
                <div className="text-xs text-zinc-500 font-medium">Active Calories</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm rounded-2xl bg-emerald-50 dark:bg-emerald-900/10">
              <CardContent className="p-4 space-y-1">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mb-2" />
                <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">Good</div>
                <div className="text-xs text-zinc-500 font-medium">Recovery Status</div>
              </CardContent>
            </Card>
          </div>
        </motion.section>

      </motion.main>

      {/* Floating AI Assistant Button & Chat overlay */}
      <AnimatePresence>
        {showAiChat && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-4 left-4 md:left-auto md:w-80 bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden z-50"
          >
            <div className="bg-zinc-900 dark:bg-zinc-800 p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                <BotMessageSquare className="w-5 h-5" />
                <span className="font-semibold text-sm">NutriCare AI</span>
              </div>
              <Button variant="ghost" size="icon" className="h-6 w-6 text-zinc-300 hover:text-white" onClick={() => setAiChat(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="p-4 h-64 overflow-y-auto space-y-4 bg-zinc-50 dark:bg-zinc-950/50 text-sm">
              <div className="bg-white dark:bg-zinc-800 p-3 rounded-2xl rounded-tl-none shadow-sm border dark:border-zinc-700 max-w-[85%]">
                Hi Alex! I noticed you skipped breakfast today. Should I find a quick, high-protein lunch spot near your office?
              </div>
            </div>
            <div className="p-3 bg-white dark:bg-zinc-900 border-t dark:border-zinc-800">
              <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 rounded-full px-4 py-2">
                <input
                  type="text"
                  placeholder="Ask me anything..."
                  className="bg-transparent border-none outline-none flex-1 text-sm text-zinc-900 dark:text-zinc-100"
                />
                <Button size="icon" className="h-6 w-6 rounded-full shrink-0">
                  <ArrowRight className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleAiChat}
        className="fixed bottom-6 right-6 h-14 w-14 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full shadow-2xl flex items-center justify-center z-50 border border-zinc-700 dark:border-zinc-200"
      >
        {showAiChat ? <X className="w-6 h-6" /> : <BotMessageSquare className="w-6 h-6" />}
      </motion.button>
    </div>
  );
}
