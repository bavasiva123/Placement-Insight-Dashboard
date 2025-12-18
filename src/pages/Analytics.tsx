import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Users, Building2, Target, Award } from "lucide-react";

// Sample data for charts
const placementTrends = [
  { year: '2020', placements: 450, companies: 25 },
  { year: '2021', placements: 520, companies: 32 },
  { year: '2022', placements: 680, companies: 45 },
  { year: '2023', placements: 750, companies: 52 },
  { year: '2024', placements: 820, companies: 58 },
];

const salaryDistribution = [
  { range: '3-5 LPA', count: 320 },
  { range: '5-8 LPA', count: 280 },
  { range: '8-12 LPA', count: 150 },
  { range: '12-20 LPA', count: 80 },
  { range: '20+ LPA', count: 25 },
];

const topCompanies = [
  { name: 'TCS', hires: 150, color: '#8B5CF6' },
  { name: 'Zoho', hires: 95, color: '#3B82F6' },
  { name: 'Wipro', hires: 85, color: '#06B6D4' },
  { name: 'Accenture', hires: 75, color: '#10B981' },
  { name: 'Cognizant', hires: 65, color: '#F59E0B' },
  { name: 'Others', hires: 185, color: '#EF4444' },
];

const monthlyPlacements = [
  { month: 'Jan', placements: 45 },
  { month: 'Feb', placements: 52 },
  { month: 'Mar', placements: 78 },
  { month: 'Apr', placements: 65 },
  { month: 'May', placements: 89 },
  { month: 'Jun', placements: 95 },
  { month: 'Jul', placements: 72 },
  { month: 'Aug', placements: 85 },
  { month: 'Sep', placements: 110 },
  { month: 'Oct', placements: 125 },
  { month: 'Nov', placements: 98 },
  { month: 'Dec', placements: 86 },
];

const Analytics = () => {
  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Analytics Dashboard</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Comprehensive insights into placement trends, company preferences, and success metrics.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              title: "Total Placements",
              value: "820",
              change: "+12.3%",
              icon: Users,
              trend: "up"
            },
            {
              title: "Companies Visited",
              value: "58",
              change: "+8.7%",
              icon: Building2,
              trend: "up"
            },
            {
              title: "Success Rate",
              value: "85.2%",
              change: "+2.1%",
              icon: Target,
              trend: "up"
            },
            {
              title: "Avg. Package",
              value: "₹12.5 LPA",
              change: "+15.2%",
              icon: Award,
              trend: "up"
            }
          ].map((metric, index) => (
            <Card key={metric.title} className="glass-card border-primary/20 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.title}</p>
                    <p className="text-2xl font-bold">{metric.value}</p>
                    <div className={`flex items-center gap-1 text-sm ${
                      metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      {metric.change}
                    </div>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <metric.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Placement Trends */}
          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle>Placement Trends Over Years</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={placementTrends}>
                  <defs>
                    <linearGradient id="colorPlacements" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.9)', 
                      border: '1px solid #8B5CF6',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="placements" 
                    stroke="#8B5CF6" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorPlacements)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Top Companies */}
          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle>Top Recruiting Companies</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={topCompanies}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="hires"
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  >
                    {topCompanies.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Salary Distribution */}
          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle>Salary Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salaryDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="range" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.9)', 
                      border: '1px solid #3B82F6',
                      borderRadius: '8px'
                    }} 
                  />
                  <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Monthly Placements */}
          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle>Monthly Placement Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyPlacements}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255,255,255,0.9)', 
                      border: '1px solid #10B981',
                      borderRadius: '8px'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="placements" 
                    stroke="#10B981" 
                    strokeWidth={3}
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Additional Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Top Skills in Demand</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { skill: "JavaScript", demand: 90 },
                  { skill: "Python", demand: 85 },
                  { skill: "Java", demand: 80 },
                  { skill: "React", demand: 75 },
                  { skill: "SQL", demand: 70 }
                ].map((skill) => (
                  <div key={skill.skill} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{skill.skill}</span>
                      <span>{skill.demand}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                        style={{ width: `${skill.demand}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Placement by Branch</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { branch: "CSE", placed: 95, total: 120 },
                  { branch: "IT", placed: 88, total: 100 },
                  { branch: "ECE", placed: 75, total: 90 },
                  { branch: "EEE", placed: 65, total: 80 },
                  { branch: "MECH", placed: 45, total: 70 }
                ].map((branch) => (
                  <div key={branch.branch} className="flex items-center justify-between">
                    <span className="font-medium">{branch.branch}</span>
                    <div className="text-right">
                      <div className="text-sm font-semibold">
                        {branch.placed}/{branch.total}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {Math.round((branch.placed / branch.total) * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Recent Highlights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="font-medium text-primary">Record Breaking Year!</p>
                  <p className="text-muted-foreground">820 students placed with highest ever success rate of 85.2%</p>
                </div>
                <div className="p-3 bg-secondary/5 rounded-lg">
                  <p className="font-medium text-secondary">Top Package Alert</p>
                  <p className="text-muted-foreground">Highest package of ₹45 LPA offered by leading tech company</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-600">New Partnership</p>
                  <p className="text-muted-foreground">15 new companies joined our placement program this year</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Analytics;