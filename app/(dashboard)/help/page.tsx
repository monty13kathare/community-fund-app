// app/help/page.tsx
'use client'

import { useState } from 'react'
import {
  HelpCircle,
  Book,
  MessageCircle,
  Mail,
  Phone,
  FileText,
  Video,
  ChevronRight,
  Search,
  ExternalLink,
  Users,
  Wallet,
  TrendingUp,
  Shield
} from 'lucide-react'

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Topics', icon: Book },
    { id: 'getting-started', name: 'Getting Started', icon: HelpCircle },
    { id: 'groups', name: 'Managing Groups', icon: Users },
    { id: 'payments', name: 'Payments & Contributions', icon: Wallet },
    { id: 'loans', name: 'Loans & Requests', icon: TrendingUp },
    { id: 'security', name: 'Security & Privacy', icon: Shield },
  ]

  const faqs = [
    {
      id: '1',
      category: 'getting-started',
      question: 'How do I create my first group?',
      answer: 'To create a group, click on "Create Group" from the sidebar or dashboard. Fill in the group details including name, description, contribution type (monthly/weekly/daily), and contribution amount. Set up group rules like minimum members, approval requirements, and loan terms. Once created, you can invite members via email or share an invite link.'
    },
    {
      id: '2',
      category: 'groups',
      question: 'How do I add members to my group?',
      answer: 'You can add members by going to your group page and clicking "Invite Members". You can invite members via email invitation or share a unique group invite link. New members will need to accept the invitation and may need approval from existing members depending on group settings.'
    },
    {
      id: '3',
      category: 'payments',
      question: 'How do contributions work?',
      answer: 'Contributions are collected based on your group settings (monthly, weekly, or daily). Members receive reminders before the due date. You can make payments through UPI, bank transfer, or cards. The system tracks all contributions and shows pending and overdue payments. Auto-pay can be enabled for automatic deductions.'
    },
    {
      id: '4',
      category: 'loans',
      question: 'How do I request a loan from my group?',
      answer: 'To request a loan, go to "Fund Requests" and click "New Request". Select your group, enter the amount and purpose, and choose a repayment period. Your request will be sent to all group members for approval. The loan is disbursed once it meets the minimum approval percentage set in group rules.'
    },
    {
      id: '5',
      category: 'loans',
      question: 'What happens if I miss a loan repayment?',
      answer: 'If you miss a loan repayment, late payment fees may apply as per group rules. The system will send reminders for overdue payments. Continued non-payment may affect your ability to request future loans and could impact your standing in the group. Contact your group admin if you\'re facing genuine difficulties.'
    },
    {
      id: '6',
      category: 'security',
      question: 'How secure is my financial information?',
      answer: 'We use bank-grade encryption to protect all financial data. Payment information is processed through secure payment gateways and is never stored on our servers. Two-factor authentication is available for additional account security. All transactions are logged and can be reviewed in your transaction history.'
    },
    {
      id: '7',
      category: 'groups',
      question: 'Can I be part of multiple groups?',
      answer: 'Yes, you can join and participate in multiple groups simultaneously. Your dashboard provides an overview of all your groups, and you can easily switch between them. Each group maintains separate funds, rules, and transaction histories.'
    },
    {
      id: '8',
      category: 'payments',
      question: 'How do I track my contributions and loans?',
      answer: 'All contributions, loans, and repayments are tracked in the "Transaction History" section. You can filter by group, date range, and transaction type. Monthly statements can be downloaded for your records. The dashboard also provides visual charts showing your contribution patterns and loan status.'
    }
  ]

  const guides = [
    {
      title: 'Complete Beginner\'s Guide',
      description: 'Everything you need to know to get started with Community Fund',
      icon: Book,
      type: 'article'
    },
    {
      title: 'Creating and Managing Groups',
      description: 'Step-by-step guide to setting up and managing your groups',
      icon: Users,
      type: 'video'
    },
    {
      title: 'Understanding Loan Process',
      description: 'Detailed explanation of how loans and approvals work',
      icon: TrendingUp,
      type: 'article'
    },
    {
      title: 'Payment Methods Guide',
      description: 'Learn about different payment options and how to use them',
      icon: Wallet,
      type: 'article'
    }
  ]

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Help Center</h1>
        <p className="text-gray-600 mt-1">Find answers, guides, and support for all your questions</p>
      </div>

      {/* Search Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">How can we help you?</h2>
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for answers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="p-6 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all text-left">
          <MessageCircle className="w-8 h-8 text-blue-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">Live Chat Support</h3>
          <p className="text-sm text-gray-600">Chat with our support team</p>
          <p className="text-xs text-green-600 mt-2">● Available Now</p>
        </button>
        <button className="p-6 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all text-left">
          <Mail className="w-8 h-8 text-purple-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">Email Support</h3>
          <p className="text-sm text-gray-600">support@communityfund.com</p>
          <p className="text-xs text-gray-500 mt-2">24-48 hour response</p>
        </button>
        <button className="p-6 bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all text-left">
          <Phone className="w-8 h-8 text-green-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">Phone Support</h3>
          <p className="text-sm text-gray-600">+91 1800 123 4567</p>
          <p className="text-xs text-gray-500 mt-2">Mon-Fri, 9AM-6PM</p>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Categories */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
            <div className="space-y-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    activeCategory === category.id
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <category.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Popular Guides */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mt-4">
            <h3 className="font-semibold text-gray-900 mb-3">Popular Guides</h3>
            <div className="space-y-2">
              {guides.map((guide, index) => (
                <button key={index} className="w-full p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-start space-x-3">
                    <guide.icon className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{guide.title}</h4>
                      <p className="text-xs text-gray-600 mt-0.5">{guide.description}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        {guide.type === 'video' ? (
                          <Video className="w-3 h-3 text-gray-400" />
                        ) : (
                          <FileText className="w-3 h-3 text-gray-400" />
                        )}
                        <span className="text-xs text-gray-500 capitalize">{guide.type}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-200">
            <div className="p-4">
              <h3 className="font-semibold text-gray-900">Frequently Asked Questions</h3>
              <p className="text-sm text-gray-600 mt-1">
                {filteredFaqs.length} questions found
              </p>
            </div>
            <div className="divide-y divide-gray-200">
              {filteredFaqs.map((faq) => (
                <details key={faq.id} className="group">
                  <summary className="p-4 cursor-pointer list-none flex items-center justify-between hover:bg-gray-50">
                    <span className="text-sm font-medium text-gray-900">{faq.question}</span>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="px-4 pb-4">
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Contact Card */}
          <div className="mt-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
            <h3 className="text-xl font-bold mb-2">Still need help?</h3>
            <p className="text-purple-100 mb-4">
              Our support team is here to assist you with any questions or issues.
            </p>
            <button className="px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors inline-flex items-center space-x-2">
              <span>Contact Support</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}