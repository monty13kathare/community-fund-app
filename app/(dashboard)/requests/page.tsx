// app/requests/page.tsx
'use client'

import { useState } from 'react'
import { 
  TrendingUp, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search,
  Filter,
  Eye,
  ThumbsUp,
  ThumbsDown,
  AlertCircle,
  IndianRupee,
  Calendar,
  Users
} from 'lucide-react'
import {
  LineChart,
  Line,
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
import { FundRequest } from '@/app/types'

export default function FundRequestsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedRequest, setSelectedRequest] = useState<FundRequest | null>(null)
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)

  // Mock data
  const [requests, setRequests] = useState<FundRequest[]>([
    {
      id: '1',
      groupId: '1',
      groupName: 'Family Fund',
      requesterId: 'u1',
      requesterName: 'John Doe',
      amount: 15000,
      purpose: 'Medical emergency',
      status: 'pending',
      approvals: [
        { memberId: 'm1', memberName: 'Jane Smith', status: 'approved', timestamp: '2026-04-10' },
        { memberId: 'm2', memberName: 'Mike Johnson', status: 'pending' },
        { memberId: 'm3', memberName: 'Sarah Williams', status: 'approved', timestamp: '2026-04-11' },
        { memberId: 'm4', memberName: 'David Brown', status: 'pending' },
      ],
      createdAt: '2026-04-10',
      repaymentTerms: {
        totalAmount: 15000,
        interestRate: 5,
        tenure: 6,
        installmentAmount: 2562.5,
        startDate: '2026-05-01',
        endDate: '2026-10-01'
      }
    },
    {
      id: '2',
      groupId: '2',
      groupName: 'Friends Circle',
      requesterId: 'u2',
      requesterName: 'Jane Smith',
      amount: 5000,
      purpose: 'Home repair',
      status: 'approved',
      approvals: [
        { memberId: 'm1', memberName: 'John Doe', status: 'approved', timestamp: '2026-04-08' },
        { memberId: 'm2', memberName: 'Mike Johnson', status: 'approved', timestamp: '2026-04-09' },
      ],
      createdAt: '2026-04-08',
      approvedAt: '2026-04-09',
      repaymentTerms: {
        totalAmount: 5000,
        interestRate: 3,
        tenure: 3,
        installmentAmount: 1708.33,
        startDate: '2026-05-01',
        endDate: '2026-07-01'
      }
    },
    {
      id: '3',
      groupId: '3',
      groupName: 'Office Club',
      requesterId: 'u3',
      requesterName: 'Mike Johnson',
      amount: 25000,
      purpose: 'Education fees',
      status: 'disbursed',
      approvals: [
        { memberId: 'm1', memberName: 'John Doe', status: 'approved', timestamp: '2026-04-01' },
        { memberId: 'm2', memberName: 'Jane Smith', status: 'approved', timestamp: '2026-04-02' },
        { memberId: 'm3', memberName: 'Sarah Williams', status: 'approved', timestamp: '2026-04-02' },
      ],
      createdAt: '2026-04-01',
      approvedAt: '2026-04-02',
      disbursedAt: '2026-04-03',
      repaymentTerms: {
        totalAmount: 25000,
        interestRate: 4,
        tenure: 12,
        installmentAmount: 2187.5,
        startDate: '2026-05-01',
        endDate: '2027-04-01'
      }
    },
    {
      id: '4',
      groupId: '1',
      groupName: 'Family Fund',
      requesterId: 'u4',
      requesterName: 'Sarah Williams',
      amount: 8000,
      purpose: 'Vehicle repair',
      status: 'rejected',
      approvals: [
        { memberId: 'm1', memberName: 'John Doe', status: 'rejected', timestamp: '2026-04-07' },
        { memberId: 'm2', memberName: 'Jane Smith', status: 'approved', timestamp: '2026-04-07' },
      ],
      createdAt: '2026-04-07',
    }
  ])

  const stats = {
    totalRequests: 12,
    pending: 4,
    approved: 5,
    disbursed: 3,
    rejected: 0,
    totalDisbursed: 45000
  }

  const monthlyRequestsData = [
    { month: 'Jan', requests: 8, approved: 6 },
    { month: 'Feb', requests: 10, approved: 8 },
    { month: 'Mar', requests: 12, approved: 9 },
    { month: 'Apr', requests: 12, approved: 8 },
  ]

  const statusDistributionData = [
    { name: 'Pending', value: 4, color: '#F59E0B' },
    { name: 'Approved', value: 5, color: '#3B82F6' },
    { name: 'Disbursed', value: 3, color: '#10B981' },
    { name: 'Rejected', value: 0, color: '#EF4444' },
  ]

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.requesterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.groupName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.purpose.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700'
      case 'approved': return 'bg-blue-100 text-blue-700'
      case 'disbursed': return 'bg-green-100 text-green-700'
      case 'rejected': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'pending': return <Clock className="w-4 h-4 text-yellow-600" />
      case 'approved': return <CheckCircle className="w-4 h-4 text-blue-600" />
      case 'disbursed': return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'rejected': return <XCircle className="w-4 h-4 text-red-600" />
      default: return null
    }
  }

  const calculateApprovalProgress = (request: FundRequest) => {
    const totalMembers = request.approvals.length
    const approved = request.approvals.filter(a => a.status === 'approved').length
    return (approved / totalMembers) * 100
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Fund Requests</h1>
          <p className="text-gray-600 mt-1">Manage and track fund requests across all groups</p>
        </div>
        <button
          onClick={() => setShowRequestModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <TrendingUp className="w-4 h-4" />
          <span>New Request</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-linear-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 opacity-75" />
          </div>
          <p className="text-purple-100 text-sm">Total Requests</p>
          <p className="text-3xl font-bold mt-1">{stats.totalRequests}</p>
          <p className="text-purple-100 text-sm mt-2">All time</p>
        </div>

        <div className="bg-linear-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8 opacity-75" />
          </div>
          <p className="text-blue-100 text-sm">Pending Approval</p>
          <p className="text-3xl font-bold mt-1">{stats.pending}</p>
          <p className="text-blue-100 text-sm mt-2">Awaiting votes</p>
        </div>

        <div className="bg-linear-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <IndianRupee className="w-8 h-8 opacity-75" />
          </div>
          <p className="text-green-100 text-sm">Total Disbursed</p>
          <p className="text-3xl font-bold mt-1">₹{stats.totalDisbursed.toLocaleString()}</p>
          <p className="text-green-100 text-sm mt-2">{stats.disbursed} requests</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Request Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyRequestsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="requests" 
                stroke="#8B5CF6" 
                strokeWidth={2}
                dot={{ fill: '#8B5CF6', r: 4 }}
                name="Total Requests"
              />
              <Line 
                type="monotone" 
                dataKey="approved" 
                stroke="#10B981" 
                strokeWidth={2}
                dot={{ fill: '#10B981', r: 4 }}
                name="Approved"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Request Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusDistributionData.map((entry, index) => (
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
            placeholder="Search by member, group, or purpose..."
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
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="disbursed">Disbursed</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Requests Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRequests.map((request) => (
          <div key={request.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-lg font-semibold text-purple-600">
                        {request.requesterName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{request.requesterName}</h3>
                      <p className="text-sm text-gray-600">{request.groupName}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(request.status)}
                  <span className={`px-3 py-1 text-xs rounded-full ${getStatusColor(request.status)}`}>
                    {request.status}
                  </span>
                </div>
              </div>

              {/* Request Details */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Amount Requested</span>
                  <span className="text-lg font-bold text-gray-900">₹{request.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Purpose</span>
                  <span className="text-sm text-gray-900">{request.purpose}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Requested On</span>
                  <span className="text-sm text-gray-900">{request.createdAt}</span>
                </div>
              </div>

              {/* Approval Progress */}
              {request.status === 'pending' && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Approval Progress</span>
                    <span className="text-sm text-gray-600">
                      {request.approvals.filter(a => a.status === 'approved').length}/{request.approvals.length} Approved
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${calculateApprovalProgress(request)}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Repayment Terms (if approved/disbursed) */}
              {request.repaymentTerms && (request.status === 'approved' || request.status === 'disbursed') && (
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Repayment Terms</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Interest Rate:</span>
                      <span className="ml-2 font-medium">{request.repaymentTerms.interestRate}% p.a.</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Tenure:</span>
                      <span className="ml-2 font-medium">{request.repaymentTerms.tenure} months</span>
                    </div>
                    <div>
                      <span className="text-gray-600">EMI:</span>
                      <span className="ml-2 font-medium">₹{request.repaymentTerms.installmentAmount}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Total Repayment:</span>
                      <span className="ml-2 font-medium">₹{request.repaymentTerms.totalAmount}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    setSelectedRequest(request)
                    setShowDetailModal(true)
                  }}
                  className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
                >
                  View Details
                </button>
                {request.status === 'pending' && (
                  <>
                    <button className="px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                    </button>
                    <button className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                      <ThumbsDown className="w-4 h-4" />
                    </button>
                  </>
                )}
                {request.status === 'approved' && (
                  <button className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Disburse Funds
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New Request Modal */}
      {showRequestModal && (
        <NewRequestModal onClose={() => setShowRequestModal(false)} />
      )}

      {/* Request Detail Modal */}
      {showDetailModal && selectedRequest && (
        <RequestDetailModal 
          request={selectedRequest}
          onClose={() => {
            setShowDetailModal(false)
            setSelectedRequest(null)
          }}
        />
      )}
    </div>
  )
}

// New Request Modal Component
function NewRequestModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    groupId: '',
    amount: '',
    purpose: '',
    repaymentPeriod: '6',
    documents: null
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle request creation
    console.log('Creating request:', formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Request Funds</h2>
          <p className="text-sm text-gray-600 mt-1">Submit a new fund request to your group</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Group
            </label>
            <select
              value={formData.groupId}
              onChange={(e) => setFormData({ ...formData, groupId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select a group</option>
              <option value="1">Family Fund</option>
              <option value="2">Friends Circle</option>
              <option value="3">Office Club</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount Required (₹)
            </label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter amount"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Purpose of Loan
            </label>
            <textarea
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Explain why you need this loan"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Repayment Period (months)
            </label>
            <select
              value={formData.repaymentPeriod}
              onChange={(e) => setFormData({ ...formData, repaymentPeriod: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="3">3 months</option>
              <option value="6">6 months</option>
              <option value="12">12 months</option>
              <option value="24">24 months</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Supporting Documents (Optional)
            </label>
            <input
              type="file"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">Important Information</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Your request will need approval from group members</li>
                  <li>Interest rate: 5% per annum</li>
                  <li>Processing time: 2-3 business days after approval</li>
                  <li>Late payment penalty may apply</li>
                </ul>
              </div>
            </div>
          </div>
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
            Submit Request
          </button>
        </div>
      </div>
    </div>
  )
}

// Request Detail Modal Component
function RequestDetailModal({ request, onClose }: { request: FundRequest; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Request Details</h2>
          <p className="text-sm text-gray-600 mt-1">Request ID: {request.id}</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Requester</p>
              <p className="font-medium text-gray-900">{request.requesterName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Group</p>
              <p className="font-medium text-gray-900">{request.groupName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Amount</p>
              <p className="text-xl font-bold text-blue-600">₹{request.amount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Request Date</p>
              <p className="font-medium text-gray-900">{request.createdAt}</p>
            </div>
          </div>

          {/* Purpose */}
          <div>
            <p className="text-sm text-gray-600 mb-1">Purpose</p>
            <p className="text-gray-900">{request.purpose}</p>
          </div>

          {/* Approval Status */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Member Approvals</h3>
            <div className="space-y-2">
              {request.approvals.map((approval, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-900">{approval.memberName}</span>
                  <div className="flex items-center space-x-2">
                    {approval.status === 'approved' && (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-600">Approved</span>
                        <span className="text-xs text-gray-500">{approval.timestamp}</span>
                      </>
                    )}
                    {approval.status === 'rejected' && (
                      <>
                        <XCircle className="w-4 h-4 text-red-600" />
                        <span className="text-sm text-red-600">Rejected</span>
                        <span className="text-xs text-gray-500">{approval.timestamp}</span>
                      </>
                    )}
                    {approval.status === 'pending' && (
                      <>
                        <Clock className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm text-yellow-600">Pending</span>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Timeline</h3>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 relative">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center z-10">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Request Submitted</p>
                    <p className="text-sm text-gray-600">{request.createdAt}</p>
                  </div>
                </div>
                {request.approvedAt && (
                  <div className="flex items-start space-x-4 relative">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center z-10">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">Request Approved</p>
                      <p className="text-sm text-gray-600">{request.approvedAt}</p>
                    </div>
                  </div>
                )}
                {request.disbursedAt && (
                  <div className="flex items-start space-x-4 relative">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center z-10">
                      <IndianRupee className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium">Funds Disbursed</p>
                      <p className="text-sm text-gray-600">{request.disbursedAt}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}