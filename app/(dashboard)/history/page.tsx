// app/history/page.tsx
'use client'

import { useState } from 'react'
import {
  Search,
  Filter,
  Download,
  Calendar,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  ArrowUpRight,
  ArrowDownRight,
  FileText
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import { Transaction } from '@/app/types'

export default function TransactionHistoryPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterGroup, setFilterGroup] = useState('all')
  const [dateRange, setDateRange] = useState('month')

  // Mock data
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'contribution',
      amount: 2000,
      fromUserId: 'u1',
      fromUserName: 'John Doe',
      groupId: '1',
      groupName: 'Family Fund',
      status: 'completed',
      timestamp: '2026-04-11 10:30 AM',
      reference: 'TXN123456'
    },
    {
      id: '2',
      type: 'loan_disbursement',
      amount: 15000,
      fromUserId: 'group',
      fromUserName: 'Family Fund',
      toUserId: 'u2',
      toUserName: 'Jane Smith',
      groupId: '1',
      groupName: 'Family Fund',
      status: 'completed',
      timestamp: '2026-04-10 03:15 PM',
      reference: 'LOAN789012'
    },
    {
      id: '3',
      type: 'contribution',
      amount: 500,
      fromUserId: 'u3',
      fromUserName: 'Mike Johnson',
      groupId: '2',
      groupName: 'Friends Circle',
      status: 'completed',
      timestamp: '2026-04-09 09:45 AM',
      reference: 'TXN345678'
    },
    {
      id: '4',
      type: 'loan_repayment',
      amount: 2562.5,
      fromUserId: 'u2',
      fromUserName: 'Jane Smith',
      toUserId: 'group',
      toUserName: 'Family Fund',
      groupId: '1',
      groupName: 'Family Fund',
      status: 'completed',
      timestamp: '2026-04-08 02:20 PM',
      reference: 'REPAY901234'
    },
    {
      id: '5',
      type: 'withdrawal',
      amount: 5000,
      fromUserId: 'u4',
      fromUserName: 'Sarah Williams',
      groupId: '3',
      groupName: 'Office Club',
      status: 'pending',
      timestamp: '2026-04-07 11:00 AM',
      reference: 'WTH567890'
    }
  ])

  const stats = {
    totalInflow: 52000,
    totalOutflow: 35000,
    netBalance: 17000,
    totalTransactions: 45
  }

  const monthlyFlowData = [
    { month: 'Jan', inflow: 45000, outflow: 30000 },
    { month: 'Feb', inflow: 48000, outflow: 32000 },
    { month: 'Mar', inflow: 52000, outflow: 35000 },
    { month: 'Apr', inflow: 42000, outflow: 28000 },
  ]

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.fromUserName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.groupName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.reference.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || transaction.type === filterType
    const matchesGroup = filterGroup === 'all' || transaction.groupId === filterGroup
    return matchesSearch && matchesType && matchesGroup
  })

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'contribution':
        return <ArrowUpRight className="w-4 h-4 text-green-600" />
      case 'loan_disbursement':
        return <TrendingUp className="w-4 h-4 text-blue-600" />
      case 'loan_repayment':
        return <ArrowDownRight className="w-4 h-4 text-purple-600" />
      case 'withdrawal':
        return <TrendingDown className="w-4 h-4 text-orange-600" />
      default:
        return null
    }
  }

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'contribution': return 'bg-green-100 text-green-700'
      case 'loan_disbursement': return 'bg-blue-100 text-blue-700'
      case 'loan_repayment': return 'bg-purple-100 text-purple-700'
      case 'withdrawal': return 'bg-orange-100 text-orange-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getAmountColor = (type: string) => {
    switch(type) {
      case 'contribution':
      case 'loan_repayment':
        return 'text-green-600'
      case 'loan_disbursement':
      case 'withdrawal':
        return 'text-red-600'
      default:
        return 'text-gray-900'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transaction History</h1>
          <p className="text-gray-600 mt-1">View and track all your financial transactions</p>
        </div>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Export Statement</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <ArrowUpRight className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600">Total Inflow</p>
          <p className="text-2xl font-bold text-green-600">₹{stats.totalInflow.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">This month</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <ArrowDownRight className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600">Total Outflow</p>
          <p className="text-2xl font-bold text-red-600">₹{stats.totalOutflow.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">This month</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <IndianRupee className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600">Net Balance</p>
          <p className="text-2xl font-bold text-blue-600">₹{stats.netBalance.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mt-1">Current balance</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600">Total Transactions</p>
          <p className="text-2xl font-bold text-gray-900">{stats.totalTransactions}</p>
          <p className="text-sm text-gray-500 mt-1">This month</p>
        </div>
      </div>

      {/* Cash Flow Chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Cash Flow Overview</h2>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={monthlyFlowData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
            <YAxis stroke="#6B7280" fontSize={12} />
            <Tooltip />
            <Area 
              type="monotone" 
              dataKey="inflow" 
              stackId="1"
              stroke="#10B981" 
              fill="#10B981" 
              fillOpacity={0.3}
              name="Inflow"
            />
            <Area 
              type="monotone" 
              dataKey="outflow" 
              stackId="2"
              stroke="#EF4444" 
              fill="#EF4444" 
              fillOpacity={0.3}
              name="Outflow"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, group, or reference..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Types</option>
          <option value="contribution">Contributions</option>
          <option value="loan_disbursement">Loan Disbursements</option>
          <option value="loan_repayment">Loan Repayments</option>
          <option value="withdrawal">Withdrawals</option>
        </select>
        <select
          value={filterGroup}
          onChange={(e) => setFilterGroup(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Groups</option>
          <option value="1">Family Fund</option>
          <option value="2">Friends Circle</option>
          <option value="3">Office Club</option>
        </select>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
          <Calendar className="w-4 h-4" />
          <span>Date Range</span>
        </button>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Transaction ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  From/To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Group
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm font-mono text-gray-600">{transaction.reference}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(transaction.type)}
                      <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(transaction.type)}`}>
                        {transaction.type.replace('_', ' ')}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {transaction.type === 'contribution' || transaction.type === 'loan_repayment'
                          ? transaction.fromUserName
                          : transaction.toUserName || 'Group'
                        }
                      </p>
                      <p className="text-xs text-gray-500">
                        {transaction.type === 'contribution' || transaction.type === 'loan_repayment'
                          ? 'To: ' + transaction.groupName
                          : 'To: ' + (transaction.toUserName || 'Group')
                        }
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-900">{transaction.groupName}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className={`text-sm font-semibold ${getAmountColor(transaction.type)}`}>
                      {transaction.type === 'contribution' || transaction.type === 'loan_repayment' ? '+' : '-'}
                      ₹{transaction.amount.toLocaleString()}
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-600">{transaction.timestamp}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      transaction.status === 'completed' 
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}