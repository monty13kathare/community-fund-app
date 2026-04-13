// types/index.ts
export interface Group {
  id: string
  name: string
  description: string
  type: 'monthly' | 'weekly' | 'daily'
  contributionAmount: number
  totalMembers: number
  totalFund: number
  activeLoans: number
  createdAt: string
  nextDueDate: string
  members: Member[]
  rules: GroupRules
}

export interface Member {
  id: string
  name: string
  email: string
  role: 'admin' | 'member'
  joinedAt: string
  totalContributed: number
  pendingContribution: number
  loansTaken: number
  avatar?: string
}

export interface Contribution {
  id: string
  groupId: string
  groupName: string
  memberId: string
  memberName: string
  amount: number
  type: 'monthly' | 'weekly' | 'daily'
  status: 'paid' | 'pending' | 'overdue'
  dueDate: string
  paidAt?: string
  paymentMethod?: string
}

export interface FundRequest {
  id: string
  groupId: string
  groupName: string
  requesterId: string
  requesterName: string
  amount: number
  purpose: string
  status: 'pending' | 'approved' | 'rejected' | 'disbursed'
  approvals: Approval[]
  createdAt: string
  approvedAt?: string
  disbursedAt?: string
  repaymentTerms?: RepaymentTerms
}

export interface Approval {
  memberId: string
  memberName: string
  status: 'approved' | 'rejected' | 'pending'
  timestamp?: string
}

export interface Transaction {
  id: string
  type: 'contribution' | 'loan_disbursement' | 'loan_repayment' | 'withdrawal'
  amount: number
  fromUserId: string
  fromUserName: string
  toUserId?: string
  toUserName?: string
  groupId: string
  groupName: string
  status: 'completed' | 'pending' | 'failed'
  timestamp: string
  reference: string
}

export interface GroupRules {
  minMembers: number
  maxMembers: number
  approvalRequired: boolean
  minApprovalPercentage: number
  latePaymentFee: number
  maxLoanAmount: number
  loanInterestRate: number
  repaymentPeriod: number
}

export interface RepaymentTerms {
  totalAmount: number
  interestRate: number
  tenure: number
  installmentAmount: number
  startDate: string
  endDate: string
}