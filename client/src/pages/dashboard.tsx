import { useDashboardStats } from "@/hooks/use-stats";
import { Layout } from "@/components/layout";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  Send, 
  MessageCircle, 
  UserCheck, 
  TrendingUp, 
  ArrowUpRight,
  MoreHorizontal
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

const data = [
  { name: 'Mon', sent: 4000, received: 2400 },
  { name: 'Tue', sent: 3000, received: 1398 },
  { name: 'Wed', sent: 2000, received: 9800 },
  { name: 'Thu', sent: 2780, received: 3908 },
  { name: 'Fri', sent: 1890, received: 4800 },
  { name: 'Sat', sent: 2390, received: 3800 },
  { name: 'Sun', sent: 3490, received: 4300 },
];

const sourceData = [
  { name: 'Website', value: 400, color: '#22c55e' },
  { name: 'Referral', value: 300, color: '#3b82f6' },
  { name: 'Social', value: 300, color: '#f59e0b' },
  { name: 'Direct', value: 200, color: '#6366f1' },
];

export default function Dashboard() {
  const { data: stats, isLoading } = useDashboardStats();

  if (isLoading) {
    return (
      <Layout>
        <div className="p-8">
          <Skeleton className="h-12 w-64 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-96 rounded-xl" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="p-4 sm:p-8 space-y-8 max-w-7xl mx-auto">
        <PageHeader 
          title="Overview" 
          description="Welcome back, here's what's happening with your messaging today."
          actions={
            <Button className="shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
              <Send className="w-4 h-4 mr-2" />
              Quick Send
            </Button>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <StatCard 
            title="Total Sent" 
            value={stats?.sent || 0} 
            icon={Send} 
            trend="+12.5%" 
            trendUp={true}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard 
            title="Messages Received" 
            value={stats?.received || 0} 
            icon={MessageCircle} 
            trend="+5.2%" 
            trendUp={true}
            color="bg-green-50 text-green-600"
          />
          <StatCard 
            title="Active Contacts" 
            value={stats?.contacts || 0} 
            icon={Users} 
            trend="-1.2%" 
            trendUp={false}
            color="bg-purple-50 text-purple-600"
          />
          <StatCard 
            title="Online Agents" 
            value={stats?.agents || 0} 
            icon={UserCheck} 
            trend="Active now" 
            trendUp={true}
            color="bg-orange-50 text-orange-600"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-slate-100 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Message Volume</CardTitle>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-4 h-4 text-slate-400" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="sent" fill="#22c55e" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="received" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-100 shadow-sm">
            <CardHeader>
              <CardTitle>Lead Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sourceData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {sourceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {sourceData.map((item) => (
                  <div key={item.name} className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-slate-600">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

function StatCard({ title, value, icon: Icon, trend, trendUp, color }: any) {
  return (
    <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-2 rounded-lg ${color}`}>
            <Icon className="w-5 h-5" />
          </div>
          {trend && (
            <div className={`flex items-center text-xs font-medium ${trendUp ? 'text-green-600' : 'text-red-500'}`}>
              {trendUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingUp className="w-3 h-3 mr-1 rotate-180" />}
              {trend}
            </div>
          )}
        </div>
        <div className="text-2xl font-bold text-slate-900">{value.toLocaleString()}</div>
        <div className="text-sm text-slate-500 mt-1">{title}</div>
      </CardContent>
    </Card>
  );
}
