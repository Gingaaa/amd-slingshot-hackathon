"use client";

import { AlertTriangle, CheckCircle, Search, MapPin, Activity } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const mockPatients = [
  { id: "P-1029", name: "Alice Johnson", age: 45, condition: "Type 2 Diabetes", status: "Critical", lastLog: "2 hrs ago", adherence: "65%" },
  { id: "P-1030", name: "Robert Smith", age: 60, condition: "Hypertension", status: "Stable", lastLog: "5 hrs ago", adherence: "92%" },
  { id: "P-1031", name: "Maria Garcia", age: 34, condition: "Gestational Diabetes", status: "Warning", lastLog: "1 day ago", adherence: "78%" },
  { id: "P-1032", name: "James Wilson", age: 52, condition: "Obesity", status: "Stable", lastLog: "3 hrs ago", adherence: "88%" },
];

export default function ProviderPortal() {
  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Provider Portal</h1>
          <p className="text-muted-foreground">Monitor patient nutrition and AI-triaged alerts.</p>
        </div>
        <div className="flex items-center space-x-2">
          <Input placeholder="Search patients..." className="w-[250px]" />
          <Button size="icon" variant="outline"><Search className="h-4 w-4" /></Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="overview">Patient Overview</TabsTrigger>
          <TabsTrigger value="locator">Care Center Locator</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* AI Triaged Alerts */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="border-destructive/50 bg-destructive/5">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-destructive text-lg">
                  <AlertTriangle className="mr-2 h-5 w-5" />
                  Critical Alerts (1)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm"><strong>Alice Johnson</strong> logged a meal with 85g sugar, violating her Type 2 Diabetes protocol.</p>
                <Button variant="destructive" size="sm" className="mt-3 w-full">Review Patient</Button>
              </CardContent>
            </Card>

            <Card className="border-amber-500/50 bg-amber-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-amber-600 dark:text-amber-400 text-lg">
                  <Activity className="mr-2 h-5 w-5" />
                  Warnings (1)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm"><strong>Maria Garcia</strong> has not logged any meals in the last 24 hours.</p>
                <Button variant="outline" size="sm" className="mt-3 w-full border-amber-500 text-amber-600">Send Reminder</Button>
              </CardContent>
            </Card>

            <Card className="border-green-500/50 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-green-600 dark:text-green-400 text-lg">
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Stable Patients (24)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">24 patients are meeting their nutritional goals consistently this week.</p>
              </CardContent>
            </Card>
          </div>

          {/* Patient Data Table */}
          <Card>
            <CardHeader>
              <CardTitle>Assigned Patients</CardTitle>
              <CardDescription>A list of your patients and their current AI-assessed status.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Adherence</TableHead>
                    <TableHead className="text-right">Last Log</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPatients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell className="font-medium">{patient.id}</TableCell>
                      <TableCell>{patient.name}</TableCell>
                      <TableCell>{patient.condition}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            patient.status === "Critical" ? "destructive" : 
                            patient.status === "Warning" ? "outline" : 
                            "default"
                          }
                          className={patient.status === "Warning" ? "text-amber-600 border-amber-600" : ""}
                        >
                          {patient.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{patient.adherence}</TableCell>
                      <TableCell className="text-right">{patient.lastLog}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="locator" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="mr-2 h-5 w-5 text-primary" />
                Affiliated Care Centers
              </CardTitle>
              <CardDescription>Locate nearby partner clinics and nutritionists to refer patients.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video w-full bg-muted rounded-md flex items-center justify-center overflow-hidden relative">
                {/* Mock Google Map */}
                <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=New+York,NY&zoom=13&size=800x400&maptype=roadmap&markers=color:red%7Clabel:C%7C40.7128,-74.0060&markers=color:blue%7Clabel:1%7C40.7180,-74.0100&markers=color:blue%7Clabel:2%7C40.7110,-74.0010&key=mock')] bg-cover bg-center opacity-50 dark:opacity-30"></div>
                <div className="z-10 bg-background/90 p-6 rounded-lg text-center shadow-lg border">
                  <MapPin className="mx-auto h-8 w-8 text-primary mb-2" />
                  <h3 className="text-lg font-bold">Interactive Map (Mocked)</h3>
                  <p className="text-sm text-muted-foreground mt-1 max-w-[250px]">
                    Google Maps API integration would be rendered here, plotting nearby health centers based on patient location.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
