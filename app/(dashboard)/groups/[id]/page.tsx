// app/groups/[id]/page.tsx - Extended with Member & Payment Management
'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import {
  Users,
  Wallet,
  TrendingUp,
  Calendar,
  Settings,
  UserPlus,
  Download,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  IndianRupee,
  Mail,
  Phone,
  Search,
  Filter,
  Eye,
  FileText,
  AlertTriangle,
  CreditCard,
  TrendingDown,
  Activity,
  BarChart3,
  Link as LinkIcon,
  Copy,
  X,
  Plus,
  Send,
  Smartphone,
  Building,
  CreditCard as CardIcon,
  QrCode,
  Shield,
  Lock
} from 'lucide-react'

// Extended Member Interface
interface ExtendedMember {
  id: string
  name: string
  email: string
  phone?: string
  role: 'admin' | 'member' | 'pending'
  status: 'active' | 'pending' | 'inactive'
  joinedAt: string
  invitedAt?: string
  invitedBy?: string
  totalContributed: number
  pendingContribution: number
  loansTaken: number
  avatar?: string
  paymentMethods?: PaymentMethod[]
}

interface PaymentMethod {
  id: string
  type: 'upi' | 'bank' | 'card'
  isDefault: boolean
  details: {
    upiId?: string
    bankName?: string
    accountNumber?: string
    ifscCode?: string
    cardType?: string
    lastFour?: string
  }
}

interface Contribution {
  id: string
  memberId: string
  memberName: string
  amount: number
  type: 'monthly' | 'weekly' | 'daily' | 'one_time'
  status: 'paid' | 'pending' | 'overdue' | 'failed'
  dueDate: string
  paidAt?: string
  paymentMethod?: string
  transactionId?: string
  receipt?: string
}

interface Invitation {
  id: string
  email: string
  name?: string
  invitedBy: string
  invitedAt: string
  status: 'pending' | 'accepted' | 'expired'
  role: 'admin' | 'member'
  inviteLink: string
  expiresAt: string
}

// Payment Processing Types
interface PaymentInitiate {
  amount: number
  purpose: 'contribution' | 'loan_repayment' | 'one_time'
  memberId: string
  groupId: string
  paymentMethod: 'upi' | 'bank' | 'card'
}

interface UpiPaymentDetails {
  upiId: string
  qrCode?: string
  vpa: string
}

interface BankTransferDetails {
  accountNumber: string
  ifscCode: string
  accountName: string
  bankName: string
  reference: string
}

export default function GroupDetailPage() {
  const params = useParams()
  const groupId = params.id as string
  const [activeTab, setActiveTab] = useState('overview')
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [showAddMemberModal, setShowAddMemberModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [showAddMoneyModal, setShowAddMoneyModal] = useState(false)
  const [selectedMember, setSelectedMember] = useState<ExtendedMember | null>(null)
  const [paymentType, setPaymentType] = useState<'contribution' | 'one_time'>('contribution')
  
  // Member Management State
  const [members, setMembers] = useState<ExtendedMember[]>([
    {
      id: 'm1',
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+91 98765 43210',
      role: 'admin',
      status: 'active',
      joinedAt: '2024-01-15',
      totalContributed: 24000,
      pendingContribution: 0,
      loansTaken: 1,
      paymentMethods: [
        {
          id: 'pm1',
          type: 'upi',
          isDefault: true,
          details: { upiId: 'john@okhdfcbank' }
        }
      ]
    },
    {
      id: 'm2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+91 98765 43211',
      role: 'member',
      status: 'active',
      joinedAt: '2024-01-16',
      invitedAt: '2024-01-14',
      invitedBy: 'John Doe',
      totalContributed: 22000,
      pendingContribution: 2000,
      loansTaken: 1,
      paymentMethods: []
    },
    {
      id: 'm3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      role: 'member',
      status: 'pending',
       joinedAt: '2024-01-16',
      invitedAt: '2026-04-10',
      invitedBy: 'John Doe',
      totalContributed: 0,
      pendingContribution: 0,
      loansTaken: 0
    }
  ])

  const [invitations, setInvitations] = useState<Invitation[]>([
    {
      id: 'inv1',
      email: 'sarah@example.com',
      name: 'Sarah Williams',
      invitedBy: 'John Doe',
      invitedAt: '2026-04-10',
      status: 'pending',
      role: 'member',
      inviteLink: `https://app.communityfund.com/invite/${groupId}/abc123`,
      expiresAt: '2026-04-17'
    },
    {
      id: 'inv2',
      email: 'david@example.com',
      invitedBy: 'John Doe',
      invitedAt: '2026-04-09',
      status: 'accepted',
      role: 'member',
      inviteLink: `https://app.communityfund.com/invite/${groupId}/def456`,
      expiresAt: '2026-04-16'
    }
  ])

  const [contributions, setContributions] = useState<Contribution[]>([
    {
      id: 'c1',
      memberId: 'm1',
      memberName: 'John Doe',
      amount: 2000,
      type: 'monthly',
      status: 'paid',
      dueDate: '2026-04-01',
      paidAt: '2026-04-01',
      paymentMethod: 'UPI',
      transactionId: 'TXN123456'
    },
    {
      id: 'c2',
      memberId: 'm2',
      memberName: 'Jane Smith',
      amount: 2000,
      type: 'monthly',
      status: 'pending',
      dueDate: '2026-04-15'
    }
  ])

  // Payment Form State
  const [paymentForm, setPaymentForm] = useState({
    amount: '',
    paymentMethod: 'upi' as 'upi' | 'bank' | 'card',
    upiId: '',
    savePaymentMethod: false,
    note: ''
  })

  // Add Member Form State
  const [addMemberForm, setAddMemberForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'member' as 'admin' | 'member',
    sendInvite: true
  })

  // Invite Form State
  const [inviteForm, setInviteForm] = useState({
    emails: '',
    role: 'member' as 'admin' | 'member',
    customMessage: ''
  })

  // Group Fund Statistics
  const fundStats = {
    totalFund: 45000,
    availableBalance: 32500,
    lockedInLoans: 12500,
    thisMonthContributions: 6000,
    pendingContributions: 2000,
    totalMembers: members.filter(m => m.status === 'active').length,
    activeMembers: members.filter(m => m.status === 'active').length,
    pendingInvites: invitations.filter(i => i.status === 'pending').length
  }

  // Mock UPI and Bank Details for receiving payments
  const groupPaymentDetails = {
    upi: {
      id: 'familyfund@okhdfcbank',
      qrCode: '/api/qr-code', // This would be an actual QR code URL
      name: 'Family Fund Group'
    },
    bank: {
      accountNumber: '12345678901',
      ifscCode: 'SBIN0001234',
      accountName: 'Family Fund Group',
      bankName: 'State Bank of India',
      branch: 'Main Branch, Mumbai'
    }
  }

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault()
    // Create new member
    const newMember: ExtendedMember = {
      id: `m${Date.now()}`,
      name: addMemberForm.name,
      email: addMemberForm.email,
      phone: addMemberForm.phone,
      role: addMemberForm.role,
      status: addMemberForm.sendInvite ? 'pending' : 'active',
      joinedAt: new Date().toISOString().split('T')[0],
      totalContributed: 0,
      pendingContribution: 0,
      loansTaken: 0
    }
    
    setMembers([...members, newMember])
    
    if (addMemberForm.sendInvite) {
      // Create invitation
      const newInvitation: Invitation = {
        id: `inv${Date.now()}`,
        email: addMemberForm.email,
        name: addMemberForm.name,
        invitedBy: 'Current User',
        invitedAt: new Date().toISOString().split('T')[0],
        status: 'pending',
        role: addMemberForm.role,
        inviteLink: `https://app.communityfund.com/invite/${groupId}/${Date.now()}`,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      }
      setInvitations([...invitations, newInvitation])
    }
    
    setShowAddMemberModal(false)
    setAddMemberForm({ name: '', email: '', phone: '', role: 'member', sendInvite: true })
  }

  const handleSendInvites = async (e: React.FormEvent) => {
    e.preventDefault()
    const emailList = inviteForm.emails.split('\n').filter(email => email.trim())
    
    const newInvitations = emailList.map(email => ({
      id: `inv${Date.now()}-${Math.random()}`,
      email: email.trim(),
      invitedBy: 'Current User',
      invitedAt: new Date().toISOString().split('T')[0],
      status: 'pending' as const,
      role: inviteForm.role,
      inviteLink: `https://app.communityfund.com/invite/${groupId}/${Date.now()}`,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    }))
    
    setInvitations([...invitations, ...newInvitations])
    setShowInviteModal(false)
    setInviteForm({ emails: '', role: 'member', customMessage: '' })
  }

  const handleInitiatePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    const amount = parseFloat(paymentForm.amount)
    
    if (paymentForm.paymentMethod === 'upi') {
      // Process UPI payment
      const paymentData: PaymentInitiate = {
        amount,
        purpose: paymentType,
        memberId: 'current-user-id',
        groupId,
        paymentMethod: 'upi'
      }
      
      // In production, this would call your backend API to create a UPI payment request
      console.log('Initiating UPI payment:', paymentData)
      
      // Simulate payment processing
      setTimeout(() => {
        // Record contribution after successful payment
        const newContribution: Contribution = {
          id: `c${Date.now()}`,
          memberId: 'current-user-id',
          memberName: 'John Doe',
          amount,
          type: paymentType === 'contribution' ? 'monthly' : 'one_time',
          status: 'paid',
          dueDate: new Date().toISOString().split('T')[0],
          paidAt: new Date().toISOString(),
          paymentMethod: 'UPI',
          transactionId: `TXN${Date.now()}`
        }
        setContributions([...contributions, newContribution])
        setShowPaymentModal(false)
        setShowAddMoneyModal(false)
        alert('Payment successful! ₹' + amount + ' has been added to the group fund.')
      }, 2000)
    }
  }

  const copyInviteLink = (link: string) => {
    navigator.clipboard.writeText(link)
    alert('Invite link copied to clipboard!')
  }

  const resendInvitation = (invitation: Invitation) => {
    // Resend invitation logic
    alert(`Invitation resent to ${invitation.email}`)
  }

  const cancelInvitation = (invitationId: string) => {
    setInvitations(invitations.filter(inv => inv.id !== invitationId))
  }

  const getContributionStatus = (memberId: string) => {
    const memberContributions = contributions.filter(c => c.memberId === memberId)
    const pending = memberContributions.find(c => c.status === 'pending')
    const overdue = memberContributions.find(c => c.status === 'overdue')
    
    if (overdue) return { status: 'overdue', color: 'text-red-600', bg: 'bg-red-50' }
    if (pending) return { status: 'pending', color: 'text-yellow-600', bg: 'bg-yellow-50' }
    return { status: 'paid', color: 'text-green-600', bg: 'bg-green-50' }
  }

  return (
    <div className="space-y-6">
      {/* Header with Fund Balance */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Family Fund</h1>
              <p className="text-gray-600">Monthly family savings and emergency fund</p>
              <div className="flex items-center space-x-4 mt-3">
                <div className="flex items-center space-x-1 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{fundStats.activeMembers} members</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-gray-600">
                  <Wallet className="w-4 h-4" />
                  <span className="font-semibold text-green-600">₹{fundStats.availableBalance.toLocaleString()} available</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowAddMoneyModal(true)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <IndianRupee className="w-4 h-4" />
              <span>Add Money</span>
            </button>
            <button
              onClick={() => setShowInviteModal(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>Invite</span>
            </button>
            <button
              onClick={() => setShowAddMemberModal(true)}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Plus className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Quick Fund Stats */}
        <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
          <div>
            <p className="text-xs text-gray-600">Total Fund</p>
            <p className="text-xl font-bold">₹{fundStats.totalFund.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Locked in Loans</p>
            <p className="text-xl font-bold text-orange-600">₹{fundStats.lockedInLoans.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">This Month's Contributions</p>
            <p className="text-xl font-bold text-green-600">₹{fundStats.thisMonthContributions.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Pending</p>
            <p className="text-xl font-bold text-yellow-600">₹{fundStats.pendingContributions.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'members', label: 'Members' },
              { id: 'contributions', label: 'Contributions' },
              { id: 'payment-methods', label: 'Payment Methods' },
              { id: 'invitations', label: 'Invitations' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
                {tab.id === 'invitations' && fundStats.pendingInvites > 0 && (
                  <span className="ml-2 px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-xs">
                    {fundStats.pendingInvites}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Members Tab */}
          {activeTab === 'members' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Group Members</h3>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search members..."
                      className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <button
                    onClick={() => setShowAddMemberModal(true)}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm flex items-center space-x-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Member</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {members.map((member) => {
                  const contributionStatus = getContributionStatus(member.id)
                  return (
                    <div key={member.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                            {member.name.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold text-gray-900">{member.name}</h4>
                              <span className={`px-2 py-0.5 text-xs rounded-full ${
                                member.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'
                              }`}>
                                {member.role}
                              </span>
                              <span className={`px-2 py-0.5 text-xs rounded-full ${
                                member.status === 'active' ? 'bg-green-100 text-green-700' :
                                member.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {member.status}
                              </span>
                            </div>
                            <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                              <span className="flex items-center space-x-1">
                                <Mail className="w-3 h-3" />
                                <span>{member.email}</span>
                              </span>
                              {member.phone && (
                                <span className="flex items-center space-x-1">
                                  <Phone className="w-3 h-3" />
                                  <span>{member.phone}</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">₹{member.totalContributed.toLocaleString()}</p>
                          <p className="text-sm text-gray-600">Total Contributed</p>
                          {member.pendingContribution > 0 && (
                            <p className="text-sm text-red-600 mt-1">₹{member.pendingContribution} pending</p>
                          )}
                        </div>
                      </div>

                      {/* Contribution Status */}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${
                            contributionStatus.status === 'paid' ? 'bg-green-500' :
                            contributionStatus.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}></div>
                          <span className={`text-sm ${contributionStatus.color}`}>
                            Contribution: {contributionStatus.status}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {member.status === 'active' && (
                            <>
                              <button
                                onClick={() => {
                                  setSelectedMember(member)
                                  setPaymentType('contribution')
                                  setPaymentForm({ ...paymentForm, amount: '2000' })
                                  setShowPaymentModal(true)
                                }}
                                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                              >
                                Pay Contribution
                              </button>
                              {member.paymentMethods?.length === 0 && (
                                <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 text-sm">
                                  Add Payment Method
                                </button>
                              )}
                            </>
                          )}
                          {member.status === 'pending' && (
                            <button className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded text-sm">
                              Resend Invite
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Contributions Tab */}
          {activeTab === 'contributions' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Contribution History</h3>
                <button
                  onClick={() => setShowAddMoneyModal(true)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Contribution</span>
                </button>
              </div>

              {/* Contribution Summary */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm text-green-800">Total Received</p>
                  <p className="text-2xl font-bold text-green-900">₹{fundStats.totalFund.toLocaleString()}</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">Pending</p>
                  <p className="text-2xl font-bold text-yellow-900">₹{fundStats.pendingContributions.toLocaleString()}</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-blue-800">This Month</p>
                  <p className="text-2xl font-bold text-blue-900">₹{fundStats.thisMonthContributions.toLocaleString()}</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Member</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Type</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Due Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Paid Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Method</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Receipt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {contributions.map((contribution) => (
                      <tr key={contribution.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm">{contribution.memberName}</td>
                        <td className="px-4 py-3 text-sm font-medium">₹{contribution.amount}</td>
                        <td className="px-4 py-3 text-sm">{contribution.type}</td>
                        <td className="px-4 py-3 text-sm">{contribution.dueDate}</td>
                        <td className="px-4 py-3 text-sm">{contribution.paidAt || '-'}</td>
                        <td className="px-4 py-3 text-sm">{contribution.paymentMethod || '-'}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            contribution.status === 'paid' ? 'bg-green-100 text-green-700' :
                            contribution.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {contribution.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {contribution.status === 'paid' && (
                            <button className="text-blue-600 hover:text-blue-700 text-sm">
                              Download
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Payment Methods Tab */}
          {activeTab === 'payment-methods' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Group Payment Details</h3>
                <p className="text-sm text-gray-600 mb-4">Share these details with members to receive contributions</p>
                
                {/* UPI Payment */}
                <div className="border border-gray-200 rounded-lg p-6 mb-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">UPI Payment</h4>
                      <p className="text-sm text-gray-600">Scan QR or use UPI ID</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">UPI ID</p>
                      <div className="flex items-center space-x-2">
                        <code className="bg-gray-100 px-3 py-2 rounded-lg text-lg">
                          {groupPaymentDetails.upi.id}
                        </code>
                        <button
                          onClick={() => copyInviteLink(groupPaymentDetails.upi.id)}
                          className="p-2 hover:bg-gray-100 rounded-lg"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                      <QrCode className="w-16 h-16 text-gray-400" />
                    </div>
                  </div>
                </div>

                {/* Bank Transfer */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Building className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Bank Transfer</h4>
                      <p className="text-sm text-gray-600">Transfer directly to group account</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Account Holder</p>
                        <p className="font-medium">{groupPaymentDetails.bank.accountName}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Bank Name</p>
                        <p className="font-medium">{groupPaymentDetails.bank.bankName}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Account Number</p>
                        <div className="flex items-center space-x-2">
                          <code className="bg-gray-100 px-2 py-1 rounded">
                            {groupPaymentDetails.bank.accountNumber}
                          </code>
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">IFSC Code</p>
                        <div className="flex items-center space-x-2">
                          <code className="bg-gray-100 px-2 py-1 rounded">
                            {groupPaymentDetails.bank.ifscCode}
                          </code>
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Saved Payment Methods */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Payment Methods</h3>
                <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center space-x-2">
                  <Plus className="w-5 h-5" />
                  <span>Add Payment Method</span>
                </button>
              </div>
            </div>
          )}

          {/* Invitations Tab */}
          {activeTab === 'invitations' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Pending Invitations</h3>
                <button
                  onClick={() => setShowInviteModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Invites</span>
                </button>
              </div>

              {invitations.length === 0 ? (
                <div className="text-center py-12">
                  <Mail className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No pending invitations</p>
                  <button
                    onClick={() => setShowInviteModal(true)}
                    className="mt-3 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Invite members to join
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {invitations.map((invitation) => (
                    <div key={invitation.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                            <Mail className="w-5 h-5 text-gray-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{invitation.email}</p>
                            {invitation.name && (
                              <p className="text-sm text-gray-600">{invitation.name}</p>
                            )}
                            <div className="flex items-center space-x-3 mt-1 text-xs text-gray-500">
                              <span>Invited by: {invitation.invitedBy}</span>
                              <span>Sent: {invitation.invitedAt}</span>
                              <span>Expires: {invitation.expiresAt}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            invitation.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            invitation.status === 'accepted' ? 'bg-green-100 text-green-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {invitation.status}
                          </span>
                        </div>
                      </div>
                      
                      {invitation.status === 'pending' && (
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center space-x-2 flex-1">
                            <input
                              type="text"
                              value={invitation.inviteLink}
                              readOnly
                              className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                            />
                            <button
                              onClick={() => copyInviteLink(invitation.inviteLink)}
                              className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex items-center space-x-2 ml-3">
                            <button
                              onClick={() => resendInvitation(invitation)}
                              className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded text-sm"
                            >
                              Resend
                            </button>
                            <button
                              onClick={() => cancelInvitation(invitation.id)}
                              className="px-3 py-1 text-red-600 hover:bg-red-50 rounded text-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add Money Modal */}
      {showAddMoneyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Add Money to Group</h2>
                <p className="text-sm text-gray-600 mt-1">Contribute to Family Fund</p>
              </div>
              <button
                onClick={() => setShowAddMoneyModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleInitiatePayment} className="p-6 space-y-4">
              {/* Amount Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Amount
                </label>
                <div className="grid grid-cols-3 gap-3 mb-3">
                  {[500, 1000, 2000, 5000, 10000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setPaymentForm({ ...paymentForm, amount: amt.toString() })}
                      className={`py-2 px-3 border rounded-lg text-sm font-medium transition-colors ${
                        paymentForm.amount === amt.toString()
                          ? 'border-blue-500 bg-blue-50 text-blue-600'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                  <input
                    type="number"
                    value={paymentForm.amount}
                    onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                    placeholder="Enter custom amount"
                    className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              {/* Payment Purpose */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purpose
                </label>
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setPaymentType('contribution')}
                    className={`flex-1 py-2 px-3 border rounded-lg text-sm font-medium ${
                      paymentType === 'contribution'
                        ? 'border-blue-500 bg-blue-50 text-blue-600'
                        : 'border-gray-300'
                    }`}
                  >
                    Monthly Contribution
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentType('one_time')}
                    className={`flex-1 py-2 px-3 border rounded-lg text-sm font-medium ${
                      paymentType === 'one_time'
                        ? 'border-blue-500 bg-blue-50 text-blue-600'
                        : 'border-gray-300'
                    }`}
                  >
                    One-time Addition
                  </button>
                </div>
              </div>

              {/* Payment Method Selection */}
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
                      checked={paymentForm.paymentMethod === 'upi'}
                      onChange={(e) => setPaymentForm({ ...paymentForm, paymentMethod: e.target.value as any })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <Smartphone className="w-5 h-5 ml-3 text-gray-600" />
                    <span className="ml-3 font-medium">UPI</span>
                    <span className="ml-auto text-xs text-gray-500">Instant</span>
                  </label>
                  
                  <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank"
                      checked={paymentForm.paymentMethod === 'bank'}
                      onChange={(e) => setPaymentForm({ ...paymentForm, paymentMethod: e.target.value as any })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <Building className="w-5 h-5 ml-3 text-gray-600" />
                    <span className="ml-3 font-medium">Bank Transfer</span>
                    <span className="ml-auto text-xs text-gray-500">1-2 days</span>
                  </label>
                  
                  <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentForm.paymentMethod === 'card'}
                      onChange={(e) => setPaymentForm({ ...paymentForm, paymentMethod: e.target.value as any })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <CardIcon className="w-5 h-5 ml-3 text-gray-600" />
                    <span className="ml-3 font-medium">Credit/Debit Card</span>
                    <span className="ml-auto text-xs text-gray-500">Instant</span>
                  </label>
                </div>
              </div>

              {/* UPI ID Input (if UPI selected) */}
              {paymentForm.paymentMethod === 'upi' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Your UPI ID
                  </label>
                  <input
                    type="text"
                    value={paymentForm.upiId}
                    onChange={(e) => setPaymentForm({ ...paymentForm, upiId: e.target.value })}
                    placeholder="username@okhdfcbank"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-2">Or pay to group UPI ID:</p>
                    <div className="flex items-center justify-between">
                      <code className="text-sm">{groupPaymentDetails.upi.id}</code>
                      <button
                        type="button"
                        onClick={() => copyInviteLink(groupPaymentDetails.upi.id)}
                        className="text-blue-600 text-sm"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Bank Details (if Bank selected) */}
              {paymentForm.paymentMethod === 'bank' && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium mb-2">Transfer to this account:</p>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-gray-600">Account:</span> {groupPaymentDetails.bank.accountNumber}</p>
                    <p><span className="text-gray-600">IFSC:</span> {groupPaymentDetails.bank.ifscCode}</p>
                    <p><span className="text-gray-600">Bank:</span> {groupPaymentDetails.bank.bankName}</p>
                    <p><span className="text-gray-600">Name:</span> {groupPaymentDetails.bank.accountName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const details = `${groupPaymentDetails.bank.accountName}\n${groupPaymentDetails.bank.accountNumber}\n${groupPaymentDetails.bank.ifscCode}\n${groupPaymentDetails.bank.bankName}`
                      copyInviteLink(details)
                    }}
                    className="mt-3 text-blue-600 text-sm"
                  >
                    Copy All Details
                  </button>
                </div>
              )}

              {/* Save Payment Method Option */}
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={paymentForm.savePaymentMethod}
                  onChange={(e) => setPaymentForm({ ...paymentForm, savePaymentMethod: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm text-gray-700">Save this payment method for future use</span>
              </label>

              {/* Note */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Note (Optional)
                </label>
                <input
                  type="text"
                  value={paymentForm.note}
                  onChange={(e) => setPaymentForm({ ...paymentForm, note: e.target.value })}
                  placeholder="Add a note"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Security Note */}
              <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                <Shield className="w-4 h-4 text-blue-600" />
                <p className="text-xs text-blue-800">
                  Your payment is secured with 256-bit encryption
                </p>
              </div>
            </form>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowAddMoneyModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleInitiatePayment}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Lock className="w-4 h-4" />
                <span>Pay ₹{paymentForm.amount || '0'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Invite Members</h2>
              <p className="text-sm text-gray-600 mt-1">Invite people to join Family Fund</p>
            </div>

            <form onSubmit={handleSendInvites} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Addresses
                </label>
                <textarea
                  value={inviteForm.emails}
                  onChange={(e) => setInviteForm({ ...inviteForm, emails: e.target.value })}
                  placeholder="Enter email addresses (one per line)&#10;john@example.com&#10;jane@example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={5}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  Separate multiple emails with new lines
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  value={inviteForm.role}
                  onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value as 'admin' | 'member' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="member">Member</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Custom Message (Optional)
                </label>
                <textarea
                  value={inviteForm.customMessage}
                  onChange={(e) => setInviteForm({ ...inviteForm, customMessage: e.target.value })}
                  placeholder="Add a personal message to the invitation..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Invitation expires in 7 days.</strong> Members will receive an email with a link to join the group.
                </p>
              </div>
            </form>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowInviteModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSendInvites}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Invites</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {showAddMemberModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Add Member</h2>
              <p className="text-sm text-gray-600 mt-1">Add a new member to Family Fund</p>
            </div>

            <form onSubmit={handleAddMember} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={addMemberForm.name}
                  onChange={(e) => setAddMemberForm({ ...addMemberForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter member's name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={addMemberForm.email}
                  onChange={(e) => setAddMemberForm({ ...addMemberForm, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="member@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  value={addMemberForm.phone}
                  onChange={(e) => setAddMemberForm({ ...addMemberForm, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  value={addMemberForm.role}
                  onChange={(e) => setAddMemberForm({ ...addMemberForm, role: e.target.value as 'admin' | 'member' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="member">Member</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={addMemberForm.sendInvite}
                  onChange={(e) => setAddMemberForm({ ...addMemberForm, sendInvite: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm text-gray-700">Send invitation email</span>
              </label>
            </form>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowAddMemberModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddMember}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Member
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}