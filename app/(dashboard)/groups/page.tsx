// app/groups/page.tsx
'use client'

import { useState } from 'react'
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  Wallet,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  UserPlus,
  ArrowUpRight,
  Clock
} from 'lucide-react'
import Link from 'next/link'
import { Group } from '@/app/types'

export default function GroupsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  // Mock data
  const [groups, setGroups] = useState<Group[]>([
    {
      id: '1',
      name: 'Family Fund',
      description: 'Monthly family savings and emergency fund',
      type: 'monthly',
      contributionAmount: 2000,
      totalMembers: 8,
      totalFund: 45000,
      activeLoans: 2,
      createdAt: '2024-01-15',
      nextDueDate: '2026-04-20',
      members: [],
      rules: {
        minMembers: 5,
        maxMembers: 15,
        approvalRequired: true,
        minApprovalPercentage: 75,
        latePaymentFee: 100,
        maxLoanAmount: 50000,
        loanInterestRate: 5,
        repaymentPeriod: 6
      }
    },
    {
      id: '2',
      name: 'Friends Circle',
      description: 'Weekly contribution group for friends',
      type: 'weekly',
      contributionAmount: 500,
      totalMembers: 12,
      totalFund: 25000,
      activeLoans: 3,
      createdAt: '2024-02-01',
      nextDueDate: '2026-04-18',
      members: [],
      rules: {
        minMembers: 8,
        maxMembers: 20,
        approvalRequired: true,
        minApprovalPercentage: 60,
        latePaymentFee: 50,
        maxLoanAmount: 30000,
        loanInterestRate: 3,
        repaymentPeriod: 3
      }
    },
    {
      id: '3',
      name: 'Office Club',
      description: 'Office colleagues monthly fund',
      type: 'monthly',
      contributionAmount: 3000,
      totalMembers: 15,
      totalFund: 65000,
      activeLoans: 1,
      createdAt: '2023-11-10',
      nextDueDate: '2026-04-25',
      members: [],
      rules: {
        minMembers: 10,
        maxMembers: 30,
        approvalRequired: true,
        minApprovalPercentage: 70,
        latePaymentFee: 200,
        maxLoanAmount: 100000,
        loanInterestRate: 4,
        repaymentPeriod: 12
      }
    }
  ])

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || group.type === filterType
    return matchesSearch && matchesFilter
  })

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'monthly': return 'bg-blue-100 text-blue-700'
      case 'weekly': return 'bg-green-100 text-green-700'
      case 'daily': return 'bg-purple-100 text-purple-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Groups</h1>
          <p className="text-gray-600 mt-1">Manage and monitor your community groups</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Create New Group</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Groups</p>
              <p className="text-2xl font-bold text-gray-900">{groups.length}</p>
            </div>
            <Users className="w-8 h-8 text-blue-500 opacity-50" />
          </div>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Members</p>
              <p className="text-2xl font-bold text-gray-900">35</p>
            </div>
            <Users className="w-8 h-8 text-green-500 opacity-50" />
          </div>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Fund</p>
              <p className="text-2xl font-bold text-gray-900">₹1,35,000</p>
            </div>
            <Wallet className="w-8 h-8 text-purple-500 opacity-50" />
          </div>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Loans</p>
              <p className="text-2xl font-bold text-gray-900">6</p>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-500 opacity-50" />
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search groups..."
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
          <option value="monthly">Monthly</option>
          <option value="weekly">Weekly</option>
          <option value="daily">Daily</option>
        </select>
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGroups.map((group) => (
          <div key={group.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(group.type)}`}>
                      {group.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{group.description}</p>
                </div>
                <div className="relative">
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <MoreVertical className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Members</span>
                  <span className="font-medium">{group.totalMembers}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Monthly Contribution</span>
                  <span className="font-medium">₹{group.contributionAmount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Fund</span>
                  <span className="font-medium text-green-600">₹{group.totalFund.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Active Loans</span>
                  <span className="font-medium">{group.activeLoans}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-600">Next Due: {group.nextDueDate}</span>
                  </div>
                  <span className="text-xs text-orange-600 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    3 days left
                  </span>
                </div>
                <div className="flex space-x-2">
                  <Link
                    href={`/groups/${group.id}`}
                    className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium text-center"
                  >
                    View Details
                  </Link>
                  <button className="px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Group Modal */}
      {showCreateModal && (
        <CreateGroupModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  )
}

// Create Group Modal Component
function CreateGroupModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'monthly',
    contributionAmount: '',
    minMembers: '5',
    maxMembers: '20',
    approvalRequired: true,
    minApprovalPercentage: '75',
    latePaymentFee: '',
    maxLoanAmount: '',
    loanInterestRate: '',
    repaymentPeriod: '6'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle group creation
    console.log('Creating group:', formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Create New Group</h2>
          <p className="text-sm text-gray-600 mt-1">Set up your community fund group</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Group Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Family Fund"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Describe the purpose of this group"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contribution Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="weekly">Weekly</option>
                    <option value="daily">Daily</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contribution Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.contributionAmount}
                    onChange={(e) => setFormData({ ...formData, contributionAmount: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="2000"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Group Rules */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Group Rules</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minimum Members
                  </label>
                  <input
                    type="number"
                    value={formData.minMembers}
                    onChange={(e) => setFormData({ ...formData, minMembers: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Maximum Members
                  </label>
                  <input
                    type="number"
                    value={formData.maxMembers}
                    onChange={(e) => setFormData({ ...formData, maxMembers: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.approvalRequired}
                  onChange={(e) => setFormData({ ...formData, approvalRequired: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <label className="text-sm font-medium text-gray-700">
                  Require member approval for fund requests
                </label>
              </div>

              {formData.approvalRequired && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minimum Approval Percentage (%)
                  </label>
                  <input
                    type="number"
                    value={formData.minApprovalPercentage}
                    onChange={(e) => setFormData({ ...formData, minApprovalPercentage: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                    max="100"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Late Payment Fee (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.latePaymentFee}
                    onChange={(e) => setFormData({ ...formData, latePaymentFee: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Maximum Loan Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.maxLoanAmount}
                    onChange={(e) => setFormData({ ...formData, maxLoanAmount: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Interest Rate (% per annum)
                  </label>
                  <input
                    type="number"
                    value={formData.loanInterestRate}
                    onChange={(e) => setFormData({ ...formData, loanInterestRate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    step="0.1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Repayment Period (months)
                  </label>
                  <input
                    type="number"
                    value={formData.repaymentPeriod}
                    onChange={(e) => setFormData({ ...formData, repaymentPeriod: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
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
            Create Group
          </button>
        </div>
      </div>
    </div>
  )
}