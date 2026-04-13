// app/contributions/page.tsx
'use client'

import { useState } from 'react'
import { 
  Wallet, 
  Calendar, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Search,
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  IndianRupee
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { Contribution } from '@/app/types'

export default function ContributionsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterGroup, setFilterGroup] = useState('all')
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedContribution, setSelectedContribution] = useState<Contribution | null>(null)

  // Mock data
  const [contributions, setContributions] = useState<Contribution[]>([
    {
      id: '1',
      groupId: '1',
      groupName: 'Family Fund',
      memberId: 'm1',
      memberName: 'John Doe',
      amount: 2000,
      type: 'monthly',
      status: 'paid',
      dueDate: '2026-04-01',
      paidAt: '2026-04-01',
      paymentMethod: 'UPI'
    },
    {
      id: '2',
      groupId: '2',
      groupName: 'Friends Circle',
      memberId: 'm2',
      memberName: 'Jane Smith',
      amount: 500,
      type: 'weekly',
      status: 'pending',
      dueDate: '2026-04-15',
    },
    {
      id: '3',
      groupId: '1',
      groupName: 'Family Fund',
      memberId: 'm3',
      memberName: 'Mike Johnson',
      amount: 2000,
      type: 'monthly',
      status: 'overdue',
      dueDate: '2026-03-25',
    },
    {
      id: '4',
      groupId: '3',
      groupName: 'Office Club',
      memberId: 'm4',
      memberName: 'Sarah Williams',
      amount: 3000,
      type: 'monthly',
      status: 'paid',
      dueDate: '2026-04-05',
      paidAt: '2026-04-03',
      paymentMethod: 'Bank Transfer'
    }
  ])

  const stats = {
    totalContributions: 45000,
    thisMonth: 12000,
    pending: 8500,
    overdue: 2000
  }

  const monthlyData = [
    { month: 'Jan', paid: 12000, pending: 2000 },
    { month: 'Feb', paid: 15000, pending: 1500 },
    { month: 'Mar', paid: 18000, pending: 3000 },
    { month: 'Apr', paid: 12000, pending: 8500 },
  ]

  const statusData = [
    { name: 'Paid', value: 35000, color: '#10B981' },
    { name: 'Pending', value: 8500, color: '#F59E0B' },
    { name: 'Overdue', value: 2000, color: '#EF4444' },
  ]

  const filteredContributions = contributions.filter(contribution => {
    const matchesSearch = contribution.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contribution.groupName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || contribution.status === filterStatus
    const matchesGroup = filterGroup === 'all' || contribution.groupId === filterGroup
    return matchesSearch && matchesStatus && matchesGroup
  })

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'paid': return 'bg-green-100 text-green-700'
      case 'pending': return 'bg-yellow-100 text-yellow-700'
      case 'overdue': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'paid': return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'pending': return <Clock className="w-4 h-4 text-yellow-600" />
      case 'overdue': return <AlertCircle className="w-4 h-4 text-red-600" />
      default: return null
    }
  }

  const handlePayment = (contribution: Contribution) => {
    setSelectedContribution(contribution)
    setShowPaymentModal(true)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contributions</h1>
          <p className="text-gray-600 mt-1">Track and manage your contributions across all groups</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button 
            onClick={() => setShowPaymentModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <IndianRupee className="w-4 h-4" />
            <span>Make Payment</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Wallet className="w-8 h-8 opacity-75" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-blue-100 text-sm">Total Contributions</p>
          <p className="text-3xl font-bold mt-1">₹{stats.totalContributions.toLocaleString()}</p>
          <p className="text-blue-100 text-sm mt-2">All time</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-8 h-8 opacity-75" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-green-100 text-sm">This Month</p>
          <p className="text-3xl font-bold mt-1">₹{stats.thisMonth.toLocaleString()}</p>
          <p className="text-green-100 text-sm mt-2">+15% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8 opacity-75" />
          </div>
          <p className="text-yellow-100 text-sm">Pending</p>
          <p className="text-3xl font-bold mt-1">₹{stats.pending.toLocaleString()}</p>
          <p className="text-yellow-100 text-sm mt-2">4 contributions</p>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <AlertCircle className="w-8 h-8 opacity-75" />
            <TrendingDown className="w-5 h-5" />
          </div>
          <p className="text-red-100 text-sm">Overdue</p>
          <p className="text-3xl font-bold mt-1">₹{stats.overdue.toLocaleString()}</p>
          <p className="text-red-100 text-sm mt-2">2 contributions</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip />
              <Legend />
              <Bar dataKey="paid" fill="#10B981" name="Paid" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" fill="#F59E0B" name="Pending" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ₹${entry.value.toLocaleString()}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by member or group name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Status</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="overdue">Overdue</option>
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
      </div>

      {/* Contributions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Member
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Group
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Due Date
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
              {filteredContributions.map((contribution) => (
                <tr key={contribution.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">
                          {contribution.memberName.charAt(0)}
                        </span>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">{contribution.memberName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-900">{contribution.groupName}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm font-semibold text-gray-900">₹{contribution.amount}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
                      {contribution.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-600">{contribution.dueDate}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-1">
                      {getStatusIcon(contribution.status)}
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(contribution.status)}`}>
                        {contribution.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {contribution.status !== 'paid' ? (
                      <button
                        onClick={() => handlePayment(contribution)}
                        className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      >
                        Pay Now
                      </button>
                    ) : (
                      <button className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors text-sm">
                        View Receipt
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <PaymentModal 
          contribution={selectedContribution}
          onClose={() => {
            setShowPaymentModal(false)
            setSelectedContribution(null)
          }}
          onSuccess={() => {
            // Update contribution status
            setShowPaymentModal(false)
            setSelectedContribution(null)
          }}
        />
      )}
    </div>
  )
}

// Payment Modal Component
function PaymentModal({ contribution, onClose, onSuccess }: any) {
  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [amount, setAmount] = useState(contribution?.amount || '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Process payment
    onSuccess()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Make Payment</h2>
          <p className="text-sm text-gray-600 mt-1">
            {contribution ? `Pay contribution for ${contribution.groupName}` : 'Make a new contribution'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {!contribution && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Group
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Family Fund</option>
                  <option>Friends Circle</option>
                  <option>Office Club</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount (₹)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter amount"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Method
            </label>
            <div className="space-y-2">
              <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="ml-3 text-sm font-medium">UPI</span>
              </label>
              <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="ml-3 text-sm font-medium">Credit/Debit Card</span>
              </label>
              <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bank"
                  checked={paymentMethod === 'bank'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="ml-3 text-sm font-medium">Net Banking</span>
              </label>
            </div>
          </div>

          {paymentMethod === 'upi' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                UPI ID
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="username@upi"
                required
              />
            </div>
          )}

          {paymentMethod === 'card' && (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="1234 5678 9012 3456"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="MM/YY"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CVV
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="123"
                    required
                  />
                </div>
              </div>
            </div>
          )}
        </form>

        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Pay ₹{amount}
          </button>
        </div>
      </div>
    </div>
  )
}