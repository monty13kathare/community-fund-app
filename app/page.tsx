'use client'

import { 
  Users, 
  Wallet, 
  TrendingUp, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  PlusCircle
} from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

export default function Dashboard() {
  // Mock data
  const stats = [
    {
      title: 'Active Groups',
      value: '8',
      change: '+2 this month',
      icon: Users,
      color: 'bg-blue-500',
      trend: 'up'
    },
    {
      title: 'Total Contributed',
      value: '₹45,250',
      change: '+₹5,200',
      icon: Wallet,
      color: 'bg-green-500',
      trend: 'up'
    },
    {
      title: 'Active Loans',
      value: '₹12,500',
      change: '3 pending',
      icon: TrendingUp,
      color: 'bg-purple-500',
      trend: 'neutral'
    },
    {
      title: 'Upcoming Due',
      value: '₹2,500',
      change: 'Due in 3 days',
      icon: Calendar,
      color: 'bg-orange-500',
      trend: 'warning'
    }
  ]

  const recentActivities = [
    {
      id: 1,
      type: 'contribution',
      group: 'Family Fund',
      amount: '+₹2,000',
      date: 'Today, 10:30 AM',
      status: 'completed'
    },
    {
      id: 2,
      type: 'loan',
      group: 'Friends Circle',
      amount: '₹5,000',
      date: 'Yesterday, 3:15 PM',
      status: 'pending'
    },
    {
      id: 3,
      type: 'withdrawal',
      group: 'Office Club',
      amount: '-₹10,000',
      date: 'Dec 15, 2023',
      status: 'completed'
    },
    {
      id: 4,
      type: 'contribution',
      group: 'Neighborhood',
      amount: '+₹1,500',
      date: 'Dec 14, 2023',
      status: 'completed'
    }
  ]

  const upcomingDues = [
    { group: 'Family Fund', amount: '₹2,000', dueDate: '2 days left', progress: 75 },
    { group: 'Friends Circle', amount: '₹1,500', dueDate: '5 days left', progress: 50 },
    { group: 'Office Club', amount: '₹3,000', dueDate: '1 week left', progress: 30 },
  ]

  // Monthly contribution data
  const monthlyData = [
    { month: 'Jan', contributions: 12000, loans: 5000 },
    { month: 'Feb', contributions: 15000, loans: 8000 },
    { month: 'Mar', contributions: 18000, loans: 6000 },
    { month: 'Apr', contributions: 14000, loans: 10000 },
    { month: 'May', contributions: 22000, loans: 7000 },
    { month: 'Jun', contributions: 25000, loans: 12000 },
    { month: 'Jul', contributions: 28000, loans: 9000 },
    { month: 'Aug', contributions: 26000, loans: 11000 },
    { month: 'Sep', contributions: 30000, loans: 8000 },
    { month: 'Oct', contributions: 35000, loans: 15000 },
    { month: 'Nov', contributions: 38000, loans: 13000 },
    { month: 'Dec', contributions: 45250, loans: 12500 },
  ]

  // Group-wise contribution data
  const groupData = [
    { name: 'Family Fund', value: 15000, color: '#3B82F6' },
    { name: 'Friends Circle', value: 12000, color: '#10B981' },
    { name: 'Office Club', value: 10000, color: '#8B5CF6' },
    { name: 'Neighborhood', value: 8250, color: '#F59E0B' },
  ]

  // Weekly activity data
  const weeklyData = [
    { day: 'Mon', amount: 2500 },
    { day: 'Tue', amount: 3200 },
    { day: 'Wed', amount: 1800 },
    { day: 'Thu', amount: 4100 },
    { day: 'Fri', amount: 2900 },
    { day: 'Sat', amount: 1500 },
    { day: 'Sun', amount: 800 },
  ]

  const COLORS = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4']

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{label}</p>
          {payload.map((item: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: item.color }}>
              {item.name}: ₹{item.value.toLocaleString()}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-linear-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back, John! 👋</h1>
        <p className="text-blue-100">Here's what's happening with your community funds today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              {stat.trend === 'up' && <ArrowUpRight className="w-5 h-5 text-green-500" />}
              {stat.trend === 'down' && <ArrowDownRight className="w-5 h-5 text-red-500" />}
            </div>
            <h3 className="text-sm font-medium text-gray-600">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-2">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend - Area Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Monthly Contribution Trend</h2>
            <select className="text-sm border border-gray-300 rounded-lg px-3 py-1">
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorContributions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorLoans" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="contributions" 
                stroke="#3B82F6" 
                strokeWidth={2}
                fill="url(#colorContributions)"
                name="Contributions"
              />
              <Area 
                type="monotone" 
                dataKey="loans" 
                stroke="#8B5CF6" 
                strokeWidth={2}
                fill="url(#colorLoans)"
                name="Loans"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Group Distribution - Pie Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Group-wise Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={groupData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ₹${entry.value.toLocaleString()}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {groupData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Fund Size</span>
              <span className="font-semibold">₹90,500</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Active Members</span>
              <span className="font-semibold">124</span>
            </div>
          </div>
        </div>
      </div>

      {/* Second Row Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity - Bar Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Weekly Activity</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="day" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="amount" fill="#10B981" radius={[4, 4, 0, 0]} name="Amount" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Comparison - Line Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Monthly Comparison</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="contributions" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ fill: '#3B82F6', r: 4 }}
                name="Contributions"
              />
              <Line 
                type="monotone" 
                dataKey="loans" 
                stroke="#EF4444" 
                strokeWidth={2}
                dot={{ fill: '#EF4444', r: 4 }}
                name="Loans"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activities and Upcoming Dues */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activities</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      activity.type === 'contribution' ? 'bg-green-100' : 
                      activity.type === 'loan' ? 'bg-purple-100' : 'bg-red-100'
                    }`}>
                      {activity.type === 'contribution' ? (
                        <ArrowUpRight className="w-4 h-4 text-green-600" />
                      ) : activity.type === 'loan' ? (
                        <TrendingUp className="w-4 h-4 text-purple-600" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.group}</p>
                      <p className="text-sm text-gray-500">{activity.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`font-semibold ${
                      activity.type === 'contribution' ? 'text-green-600' :
                      activity.type === 'loan' ? 'text-purple-600' : 'text-red-600'
                    }`}>
                      {activity.amount}
                    </span>
                    {activity.status === 'completed' ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <Clock className="w-4 h-4 text-yellow-500" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Dues */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Upcoming Contributions</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {upcomingDues.map((due, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-900">{due.group}</p>
                    <p className="text-sm text-gray-500">{due.dueDate}</p>
                  </div>
                  <span className="font-semibold text-gray-900">{due.amount}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${due.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
            <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Make Contribution
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all group">
          <PlusCircle className="w-6 h-6 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold text-gray-900">Create New Group</h3>
          <p className="text-sm text-gray-500">Start a new community fund</p>
        </button>
        <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-green-500 hover:shadow-md transition-all group">
          <Wallet className="w-6 h-6 text-green-600 mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold text-gray-900">Request Funds</h3>
          <p className="text-sm text-gray-500">Apply for a loan from your groups</p>
        </button>
        <button className="p-4 bg-white rounded-xl border border-gray-200 hover:border-purple-500 hover:shadow-md transition-all group">
          <Users className="w-6 h-6 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold text-gray-900">Invite Members</h3>
          <p className="text-sm text-gray-500">Add people to your groups</p>
        </button>
      </div>
    </div>
  )
}