"use client";

import { useState } from "react";
import { Camera, Upload, AlertTriangle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export default function PatientDashboard() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [geminiResult, setGeminiResult] = useState<any>(null);

  const [chatMessages, setChatMessages] = useState([
    { role: "model", content: "Hello! I noticed you logged a workout earlier. Make sure to hydrate and prioritize protein in your next meal to aid recovery." }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMessage = { role: "user", content: chatInput.trim() };
    const newMessages = [...chatMessages, userMessage];
    
    setChatMessages(newMessages);
    setChatInput("");
    setIsChatLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages })
      });

      if (!res.ok) {
        throw new Error("Failed to fetch response");
      }

      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      // Add a placeholder message for the AI
      setChatMessages((prev) => [...prev, { role: "model", content: "" }]);

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          setChatMessages((prev) => {
            const updated = [...prev];
            const lastMsgIndex = updated.length - 1;
            updated[lastMsgIndex] = {
              ...updated[lastMsgIndex],
              content: updated[lastMsgIndex].content + chunk
            };
            return updated;
          });
        }
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setChatMessages((prev) => [...prev, { role: "model", content: "Sorry, I am having trouble connecting to the network right now." }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleAnalyze = () => {
    if (!selectedFile) return;
    setIsAnalyzing(true);
    
    // Simulate Gemini API Call
    setTimeout(() => {
      setGeminiResult({
        food: "Grilled Chicken Salad",
        calories: 340,
        macros: { protein: 42, carbs: 12, fat: 14 },
        healthScore: 92,
        contextualAdvice: "Excellent choice! This aligns well with your goal to increase protein intake. Given your slightly high sodium levels from yesterday, the fresh vegetables here are a great counterbalance."
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const weeklyData = [
    { day: "Mon", calories: 2100 },
    { day: "Tue", calories: 1950 },
    { day: "Wed", calories: 2200 },
    { day: "Thu", calories: 1800 },
    { day: "Fri", calories: 2400 },
    { day: "Sat", calories: 2600 },
    { day: "Sun", calories: 2000 },
  ];

  return (
    <div className="container mx-auto p-4 md:p-8 grid lg:grid-cols-3 gap-8">
      {/* Left Column: Smart Logger */}
      <div className="lg:col-span-1 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" />
              Smart Meal Logger
            </CardTitle>
            <CardDescription>Upload a photo of your meal for AI analysis.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="picture">Picture</Label>
              <Input id="picture" type="file" accept="image/*" onChange={handleFileChange} />
            </div>
            {selectedFile && (
              <div className="rounded-md border p-4 bg-muted/50 text-sm">
                Selected: {selectedFile.name}
              </div>
            )}
            <Button className="w-full" onClick={handleAnalyze} disabled={!selectedFile || isAnalyzing}>
              {isAnalyzing ? "Analyzing with Gemini..." : "Analyze Meal"}
              <Upload className="ml-2 w-4 h-4" />
            </Button>
          </CardContent>
        </Card>

        {geminiResult && (
          <Card className="border-primary/50 shadow-md">
            <CardHeader className="bg-primary/5 pb-4">
              <CardTitle className="text-lg">AI Analysis Result</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div>
                <span className="font-semibold text-lg">{geminiResult.food}</span>
                <div className="flex gap-4 mt-2 text-sm">
                  <span className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200 px-2 py-1 rounded">🔥 {geminiResult.calories} kcal</span>
                  <span className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-2 py-1 rounded">💪 {geminiResult.macros.protein}g Protein</span>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-md text-sm text-blue-900 dark:text-blue-100 flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <p>{geminiResult.contextualAdvice}</p>
              </div>
              <Button variant="outline" className="w-full" onClick={() => setGeminiResult(null)}>
                Log Meal & Clear
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Right Column: Dashboard & Charts */}
      <div className="lg:col-span-2 space-y-6">
        <div className="grid sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Daily Calories</CardDescription>
              <CardTitle className="text-3xl">1,840</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">Goal: 2,200 kcal</div>
              <div className="w-full bg-secondary h-2 mt-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full" style={{ width: "80%" }}></div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Protein</CardDescription>
              <CardTitle className="text-3xl">84g</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">Goal: 120g</div>
              <div className="w-full bg-secondary h-2 mt-2 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full" style={{ width: "70%" }}></div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Health Score</CardDescription>
              <CardTitle className="text-3xl text-primary">92</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">+5 from last week</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Caloric Intake</CardTitle>
            <CardDescription>Your tracked calories over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ChartContainer className="min-h-[300px] w-full" config={{ calories: { label: "Calories", color: "hsl(var(--primary))" } }}>
              <BarChart data={weeklyData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <Bar dataKey="calories" fill="var(--color-calories)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Dynamic Assistant Chat UI */}
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>NutriCare Assistant</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto max-h-[400px]">
            <div className="space-y-4">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <Avatar>
                    <AvatarFallback className={msg.role === "model" ? "bg-primary text-primary-foreground" : "bg-zinc-200 text-zinc-900"}>
                      {msg.role === "model" ? "AI" : "You"}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`p-3 rounded-lg text-sm ${msg.role === "user" ? "bg-blue-600 text-white rounded-tr-none" : "bg-muted rounded-tl-none"}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isChatLoading && (
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">AI</AvatarFallback>
                  </Avatar>
                  <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm text-zinc-500 animate-pulse">
                    Typing...
                  </div>
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <form onSubmit={handleChatSubmit} className="flex w-full items-center space-x-2">
              <Input 
                type="text" 
                placeholder="Ask about your diet..." 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={isChatLoading}
              />
              <Button type="submit" size="icon" disabled={isChatLoading || !chatInput.trim()}>
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
