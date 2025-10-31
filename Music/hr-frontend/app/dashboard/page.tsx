"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Activity, DollarSign, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();

  
  useEffect(() => {
    const token = document.cookie.includes("isAuthenticated=true");
    if (!token) router.push("/login");
  }, [router]);

  const stats = [
    { title: "Total Employees", value: "1,245", change: "+3.2%", icon: Users, color: "from-blue-500 to-cyan-500" },
    { title: "Present Today", value: "1,102", change: "+1.8%", icon: Activity, color: "from-emerald-500 to-teal-500" },
    { title: "Monthly Payroll", value: "LKR 12,450,000", change: "+5.1%", icon: DollarSign, color: "from-amber-500 to-orange-500" },
    { title: "Leave Requests", value: "87", change: "-2.5%", icon: TrendingUp, color: "from-violet-500 to-purple-500" },
  ];

  const handleLogout = () => {
    document.cookie = "isAuthenticated=; path=/; max-age=0"; // remove auth cookie
    router.push("/login");
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color}`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">{stat.change} from last month</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
