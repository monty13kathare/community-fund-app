// app/calendar/page.tsx
'use client'

import { useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  Users,
  IndianRupee,
  Plus,
  Filter,
  X,
  Bell,
  BellRing,
  Repeat,
  AlertCircle,
  CheckCircle,
  Trash2,
  Edit,
  Save,
  Megaphone,
  Timer,
  CalendarDays,
  Mail,
  Smartphone
} from 'lucide-react'

interface CalendarEvent {
  id: string
  title: string
  description?: string
  group: string
  groupId: string
  type: 'contribution' | 'meeting' | 'loan_due' | 'disbursement' | 'reminder' | 'other'
  date: string
  time?: string
  endTime?: string
  amount?: number
  participants?: number
  status: 'upcoming' | 'completed' | 'overdue' | 'cancelled'
  recurring?: {
    frequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
    interval: number
    endDate?: string
    daysOfWeek?: number[]
  }
  reminders: Reminder[]
  color?: string
  location?: string
  meetingLink?: string
  createdBy: string
  createdAt: string
}

interface Reminder {
  id: string
  type: 'email' | 'push' | 'sms'
  timing: number // minutes before event
  sent: boolean
  sentAt?: string
}

interface Group {
  id: string
  name: string
  type: 'monthly' | 'weekly' | 'daily'
  contributionAmount: number
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [viewType, setViewType] = useState<'month' | 'week' | 'day'>('month')
  const [filterType, setFilterType] = useState('all')
  const [showAddEventModal, setShowAddEventModal] = useState(false)
  const [showEventDetailModal, setShowEventDetailModal] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null)

  // Mock Groups
  const [groups] = useState<Group[]>([
    { id: '1', name: 'Family Fund', type: 'monthly', contributionAmount: 2000 },
    { id: '2', name: 'Friends Circle', type: 'weekly', contributionAmount: 500 },
    { id: '3', name: 'Office Club', type: 'monthly', contributionAmount: 3000 }
  ])

  // Mock Events with enhanced data
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: '1',
      title: 'Monthly Contribution Due',
      description: 'Regular monthly contribution for Family Fund',
      group: 'Family Fund',
      groupId: '1',
      type: 'contribution',
      date: '2026-04-15',
      time: '09:00 AM',
      amount: 2000,
      participants: 8,
      status: 'upcoming',
      recurring: {
        frequency: 'monthly',
        interval: 1,
        daysOfWeek: []
      },
      reminders: [
        { id: 'r1', type: 'email', timing: 1440, sent: false },
        { id: 'r2', type: 'push', timing: 60, sent: false }
      ],
      createdBy: 'John Doe',
      createdAt: '2026-01-15'
    },
    {
      id: '2',
      title: 'Weekly Contribution Due',
      group: 'Friends Circle',
      groupId: '2',
      type: 'contribution',
      date: '2026-04-12',
      time: '10:00 AM',
      amount: 500,
      participants: 12,
      status: 'upcoming',
      recurring: {
        frequency: 'weekly',
        interval: 1,
        daysOfWeek: [5]
      },
      reminders: [
        { id: 'r3', type: 'push', timing: 120, sent: false }
      ],
      createdBy: 'Jane Smith',
      createdAt: '2026-02-01'
    },
    {
      id: '3',
      title: 'Loan Repayment Due',
      description: 'EMI payment for home renovation loan',
      group: 'Family Fund',
      groupId: '1',
      type: 'loan_due',
      date: '2026-04-20',
      amount: 2562.5,
      status: 'upcoming',
      reminders: [
        { id: 'r4', type: 'email', timing: 4320, sent: false },
        { id: 'r5', type: 'sms', timing: 1440, sent: false },
        { id: 'r6', type: 'push', timing: 60, sent: false }
      ],
      createdBy: 'System',
      createdAt: '2026-03-20'
    },
    {
      id: '4',
      title: 'Group Meeting',
      description: 'Monthly review meeting',
      group: 'Office Club',
      groupId: '3',
      type: 'meeting',
      date: '2026-04-18',
      time: '03:00 PM',
      endTime: '04:30 PM',
      location: 'Google Meet',
      meetingLink: 'https://meet.google.com/abc-xyz',
      status: 'upcoming',
      reminders: [
        { id: 'r7', type: 'email', timing: 60, sent: false },
        { id: 'r8', type: 'push', timing: 15, sent: false }
      ],
      createdBy: 'Mike Johnson',
      createdAt: '2026-04-01'
    },
    {
      id: '5',
      title: 'Fund Disbursement',
      description: 'Loan amount disbursement to John Doe',
      group: 'Family Fund',
      groupId: '1',
      type: 'disbursement',
      date: '2026-04-14',
      amount: 15000,
      status: 'upcoming',
      reminders: [
        { id: 'r9', type: 'push', timing: 30, sent: false }
      ],
      createdBy: 'System',
      createdAt: '2026-04-10'
    }
  ])

  // New Event Form State
  const [newEvent, setNewEvent] = useState<Partial<CalendarEvent>>({
    title: '',
    description: '',
    group: '',
    groupId: '',
    type: 'meeting',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    endTime: '11:00',
    recurring: {
      frequency: 'monthly',
      interval: 1
    },
    reminders: [
      { id: 'new1', type: 'email', timing: 60, sent: false }
    ],
    status: 'upcoming'
  })

  const [isRecurring, setIsRecurring] = useState(false)

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()
    
    const days = []
    for (let i = 0; i < startingDay; i++) {
      days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }
    return days
  }

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0]
    return events.filter(event => {
      if (event.date === dateStr) return true
      
      // Handle recurring events
      if (event.recurring) {
        const eventDate = new Date(event.date)
        if (date < eventDate) return false
        
        const { frequency, interval, endDate } = event.recurring
        const end = endDate ? new Date(endDate) : null
        
        if (end && date > end) return false
        
        switch (frequency) {
          case 'daily':
            const daysDiff = Math.floor((date.getTime() - eventDate.getTime()) / (1000 * 60 * 60 * 24))
            return daysDiff % interval === 0
          case 'weekly':
            const weeksDiff = Math.floor((date.getTime() - eventDate.getTime()) / (1000 * 60 * 60 * 24 * 7))
            return weeksDiff % interval === 0 && date.getDay() === eventDate.getDay()
          case 'monthly':
            return date.getDate() === eventDate.getDate()
          case 'yearly':
            return date.getMonth() === eventDate.getMonth() && date.getDate() === eventDate.getDate()
        }
      }
      
      return false
    })
  }

  const getEventTypeColor = (type: string) => {
    switch(type) {
      case 'contribution': return 'bg-green-100 text-green-700 border-green-300'
      case 'meeting': return 'bg-blue-100 text-blue-700 border-blue-300'
      case 'loan_due': return 'bg-orange-100 text-orange-700 border-orange-300'
      case 'disbursement': return 'bg-purple-100 text-purple-700 border-purple-300'
      case 'reminder': return 'bg-yellow-100 text-yellow-700 border-yellow-300'
      default: return 'bg-gray-100 text-gray-700 border-gray-300'
    }
  }

  const getEventTypeIcon = (type: string) => {
    switch(type) {
      case 'contribution': return <IndianRupee className="w-4 h-4" />
      case 'meeting': return <Users className="w-4 h-4" />
      case 'loan_due': return <AlertCircle className="w-4 h-4" />
      case 'disbursement': return <CheckCircle className="w-4 h-4" />
      case 'reminder': return <Bell className="w-4 h-4" />
      default: return <CalendarIcon className="w-4 h-4" />
    }
  }

  const handleAddEvent = () => {
    if (!newEvent.title || !newEvent.groupId || !newEvent.date) {
      alert('Please fill in all required fields')
      return
    }

    const group = groups.find(g => g.id === newEvent.groupId)
    if (!group) return

    const event: CalendarEvent = {
      id: `event-${Date.now()}`,
      title: newEvent.title,
      description: newEvent.description,
      group: group.name,
      groupId: group.id,
      type: newEvent.type as CalendarEvent['type'],
      date: newEvent.date,
      time: newEvent.time,
      endTime: newEvent.endTime,
      amount: newEvent.amount,
      location: newEvent.location,
      meetingLink: newEvent.meetingLink,
      status: 'upcoming',
      recurring: isRecurring ? newEvent.recurring : undefined,
      reminders: newEvent.reminders || [],
      createdBy: 'Current User',
      createdAt: new Date().toISOString().split('T')[0]
    }

    setEvents([...events, event])
    setShowAddEventModal(false)
    resetNewEventForm()
  }

  const handleUpdateEvent = () => {
    if (!editingEvent) return
    
    setEvents(events.map(e => e.id === editingEvent.id ? editingEvent : e))
    setEditingEvent(null)
    setShowEventDetailModal(false)
  }

  const handleDeleteEvent = (eventId: string) => {
    if (confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(e => e.id !== eventId))
      setShowEventDetailModal(false)
      setSelectedEvent(null)
    }
  }

  const handleAddReminder = (event: CalendarEvent, type: 'email' | 'push' | 'sms', timing: number) => {
    const newReminder: Reminder = {
      id: `rem-${Date.now()}`,
      type,
      timing,
      sent: false
    }
    
    const updatedEvent = { ...event, reminders: [...event.reminders, newReminder] }
    setEvents(events.map(e => e.id === event.id ? updatedEvent : e))
    
    if (editingEvent?.id === event.id) {
      setEditingEvent(updatedEvent)
    }
  }

  const handleRemoveReminder = (event: CalendarEvent, reminderId: string) => {
    const updatedEvent = { ...event, reminders: event.reminders.filter(r => r.id !== reminderId) }
    setEvents(events.map(e => e.id === event.id ? updatedEvent : e))
    
    if (editingEvent?.id === event.id) {
      setEditingEvent(updatedEvent)
    }
  }

  const resetNewEventForm = () => {
    setNewEvent({
      title: '',
      description: '',
      group: '',
      groupId: '',
      type: 'meeting',
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      endTime: '11:00',
      recurring: { frequency: 'monthly', interval: 1 },
      reminders: [{ id: 'new1', type: 'email', timing: 60, sent: false }],
      status: 'upcoming'
    })
    setIsRecurring(false)
  }

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const days = getDaysInMonth(currentDate)
  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-600 mt-1">Track contributions, meetings, and important dates</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Events</option>
            <option value="contribution">Contributions</option>
            <option value="meeting">Meetings</option>
            <option value="loan_due">Loan Dues</option>
            <option value="disbursement">Disbursements</option>
            <option value="reminder">Reminders</option>
          </select>
          <button 
            onClick={() => setShowAddEventModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Event</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-semibold text-gray-900">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              <button
                onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewType('month')}
                className={`px-3 py-1 rounded-lg text-sm ${
                  viewType === 'month' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setViewType('week')}
                className={`px-3 py-1 rounded-lg text-sm ${
                  viewType === 'week' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setViewType('day')}
                className={`px-3 py-1 rounded-lg text-sm ${
                  viewType === 'day' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Day
              </button>
            </div>
          </div>

          {/* Days of Week */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {daysOfWeek.map(day => (
              <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((date, index) => (
              <div key={index} className="min-h-[100px]">
                {date && (
                  <button
                    onClick={() => setSelectedDate(date)}
                    className={`w-full h-full p-2 rounded-lg border transition-all ${
                      selectedDate && date.toDateString() === selectedDate.toDateString()
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                    } ${
                      date.toDateString() === new Date().toDateString()
                        ? 'border-blue-500 ring-2 ring-blue-200'
                        : ''
                    }`}
                  >
                    <span className="text-sm font-medium text-gray-900 block mb-1">
                      {date.getDate()}
                    </span>
                    <div className="space-y-1">
                      {getEventsForDate(date)
                        .filter(e => filterType === 'all' || e.type === filterType)
                        .slice(0, 2)
                        .map(event => (
                        <div
                          key={event.id}
                          className={`text-xs px-1.5 py-0.5 rounded truncate flex items-center space-x-1 ${getEventTypeColor(event.type)}`}
                        >
                          {event.reminders.length > 0 && <Bell className="w-3 h-3" />}
                          <span className="truncate">{event.title}</span>
                        </div>
                      ))}
                      {getEventsForDate(date).filter(e => filterType === 'all' || e.type === filterType).length > 2 && (
                        <div className="text-xs text-gray-500">
                          +{getEventsForDate(date).filter(e => filterType === 'all' || e.type === filterType).length - 2} more
                        </div>
                      )}
                    </div>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Date Events */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {selectedDate ? (
              <>Events for {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</>
            ) : (
              'Select a date to view events'
            )}
          </h3>

          {selectedDate && (
            <div className="space-y-3">
              {selectedDateEvents.filter(e => filterType === 'all' || e.type === filterType).length === 0 ? (
                <div className="text-center py-8">
                  <CalendarIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No events scheduled</p>
                  <button 
                    onClick={() => {
                      setNewEvent({ ...newEvent, date: selectedDate.toISOString().split('T')[0] })
                      setShowAddEventModal(true)
                    }}
                    className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    + Add Event
                  </button>
                </div>
              ) : (
                selectedDateEvents
                  .filter(e => filterType === 'all' || e.type === filterType)
                  .map(event => (
                  <div 
                    key={event.id} 
                    className={`p-4 rounded-lg border cursor-pointer hover:shadow-md transition-shadow ${getEventTypeColor(event.type)}`}
                    onClick={() => {
                      setSelectedEvent(event)
                      setEditingEvent(event)
                      setShowEventDetailModal(true)
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getEventTypeIcon(event.type)}
                        <h4 className="font-medium">{event.title}</h4>
                      </div>
                      {event.reminders.length > 0 && (
                        <BellRing className="w-4 h-4" />
                      )}
                    </div>
                    <div className="space-y-1 text-sm">
                      <p className="flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>{event.group}</span>
                      </p>
                      {event.time && (
                        <p className="flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>{event.time}{event.endTime && ` - ${event.endTime}`}</span>
                        </p>
                      )}
                      {event.amount && (
                        <p className="flex items-center space-x-2">
                          <IndianRupee className="w-4 h-4" />
                          <span>₹{event.amount.toLocaleString()}</span>
                        </p>
                      )}
                      {event.recurring && (
                        <p className="flex items-center space-x-2">
                          <Repeat className="w-4 h-4" />
                          <span>Recurring {event.recurring.frequency}</span>
                        </p>
                      )}
                    </div>
                    {event.reminders.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-gray-200">
                        <p className="text-xs text-gray-600 flex items-center space-x-1">
                          <Bell className="w-3 h-3" />
                          <span>{event.reminders.length} reminder{event.reminders.length > 1 ? 's' : ''} set</span>
                        </p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* Upcoming Events Summary */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-medium text-gray-900 mb-3">Upcoming This Week</h4>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {events.filter(event => {
                const eventDate = new Date(event.date)
                const today = new Date()
                today.setHours(0, 0, 0, 0)
                const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
                return eventDate >= today && eventDate <= weekFromNow
              }).filter(e => filterType === 'all' || e.type === filterType).map(event => (
                <div 
                  key={event.id} 
                  className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                  onClick={() => {
                    setSelectedEvent(event)
                    setEditingEvent(event)
                    setShowEventDetailModal(true)
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      event.type === 'contribution' ? 'bg-green-500' :
                      event.type === 'meeting' ? 'bg-blue-500' :
                      event.type === 'loan_due' ? 'bg-orange-500' : 'bg-purple-500'
                    }`}></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{event.title}</p>
                      <p className="text-xs text-gray-500">{event.date} {event.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {event.amount && (
                      <span className="text-sm font-semibold">₹{event.amount}</span>
                    )}
                    {event.reminders.length > 0 && (
                      <Bell className="w-3 h-3 text-gray-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reminder Settings Summary */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="font-medium text-gray-900 mb-2">Default Reminders</h4>
            <div className="bg-blue-50 rounded-lg p-3">
              <p className="text-xs text-blue-800 mb-2">You'll receive reminders for:</p>
              <ul className="text-xs text-blue-700 space-y-1">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3" />
                  <span>Contributions - 1 day before</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3" />
                  <span>Loan dues - 3 days before</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3 h-3" />
                  <span>Meetings - 1 hour before</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Event Modal */}
      {showAddEventModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Create New Event</h2>
                <p className="text-sm text-gray-600 mt-1">Add an event to your calendar</p>
              </div>
              <button
                onClick={() => {
                  setShowAddEventModal(false)
                  resetNewEventForm()
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Event Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Monthly Contribution"
                  required
                />
              </div>

              {/* Event Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Type
                </label>
                <select
                  value={newEvent.type}
                  onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value as CalendarEvent['type'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="meeting">Meeting</option>
                  <option value="contribution">Contribution</option>
                  <option value="loan_due">Loan Due</option>
                  <option value="disbursement">Disbursement</option>
                  <option value="reminder">Reminder</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Group Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Group <span className="text-red-500">*</span>
                </label>
                <select
                  value={newEvent.groupId}
                  onChange={(e) => {
                    const group = groups.find(g => g.id === e.target.value)
                    setNewEvent({ 
                      ...newEvent, 
                      groupId: e.target.value, 
                      group: group?.name || '',
                      amount: group?.contributionAmount
                    })
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select a group</option>
                  {groups.map(group => (
                    <option key={group.id} value={group.id}>{group.name}</option>
                  ))}
                </select>
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time
                  </label>
                  <input
                    type="time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* End Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  End Time (Optional)
                </label>
                <input
                  type="time"
                  value={newEvent.endTime}
                  onChange={(e) => setNewEvent({ ...newEvent, endTime: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Amount (for contribution/loan events) */}
              {(newEvent.type === 'contribution' || newEvent.type === 'loan_due' || newEvent.type === 'disbursement') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={newEvent.amount || ''}
                    onChange={(e) => setNewEvent({ ...newEvent, amount: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter amount"
                  />
                </div>
              )}

              {/* Location (for meetings) */}
              {newEvent.type === 'meeting' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={newEvent.location || ''}
                      onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Physical location or virtual meeting"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meeting Link
                    </label>
                    <input
                      type="url"
                      value={newEvent.meetingLink || ''}
                      onChange={(e) => setNewEvent({ ...newEvent, meetingLink: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://meet.google.com/..."
                    />
                  </div>
                </>
              )}

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={newEvent.description || ''}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Add details about this event..."
                />
              </div>

              {/* Recurring Event */}
              <div>
                <label className="flex items-center space-x-2 mb-3">
                  <input
                    type="checkbox"
                    checked={isRecurring}
                    onChange={(e) => setIsRecurring(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">Recurring Event</span>
                </label>

                {isRecurring && (
                  <div className="space-y-3 pl-6">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Frequency</label>
                        <select
                          value={newEvent.recurring?.frequency || 'monthly'}
                          onChange={(e) => setNewEvent({
                            ...newEvent,
                            recurring: { ...newEvent.recurring!, frequency: e.target.value as any }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        >
                          <option value="daily">Daily</option>
                          <option value="weekly">Weekly</option>
                          <option value="monthly">Monthly</option>
                          <option value="yearly">Yearly</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Repeat Every</label>
                        <input
                          type="number"
                          min="1"
                          value={newEvent.recurring?.interval || 1}
                          onChange={(e) => setNewEvent({
                            ...newEvent,
                            recurring: { ...newEvent.recurring!, interval: parseInt(e.target.value) }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">End Date (Optional)</label>
                      <input
                        type="date"
                        value={newEvent.recurring?.endDate || ''}
                        onChange={(e) => setNewEvent({
                          ...newEvent,
                          recurring: { ...newEvent.recurring!, endDate: e.target.value }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Reminders */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reminders
                </label>
                <div className="space-y-2">
                  {newEvent.reminders?.map((reminder, index) => (
                    <div key={reminder.id} className="flex items-center space-x-2">
                      <select
                        value={reminder.type}
                        onChange={(e) => {
                          const updated = [...(newEvent.reminders || [])]
                          updated[index].type = e.target.value as 'email' | 'push' | 'sms'
                          setNewEvent({ ...newEvent, reminders: updated })
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="email">Email</option>
                        <option value="push">Push Notification</option>
                        <option value="sms">SMS</option>
                      </select>
                      <select
                        value={reminder.timing}
                        onChange={(e) => {
                          const updated = [...(newEvent.reminders || [])]
                          updated[index].timing = parseInt(e.target.value)
                          setNewEvent({ ...newEvent, reminders: updated })
                        }}
                        className="w-40 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="15">15 minutes before</option>
                        <option value="30">30 minutes before</option>
                        <option value="60">1 hour before</option>
                        <option value="120">2 hours before</option>
                        <option value="1440">1 day before</option>
                        <option value="4320">3 days before</option>
                        <option value="10080">1 week before</option>
                      </select>
                      <button
                        onClick={() => {
                          const updated = (newEvent.reminders || []).filter((_, i) => i !== index)
                          setNewEvent({ ...newEvent, reminders: updated })
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    const newReminder: Reminder = {
                      id: `rem-${Date.now()}`,
                      type: 'email',
                      timing: 60,
                      sent: false
                    }
                    setNewEvent({
                      ...newEvent,
                      reminders: [...(newEvent.reminders || []), newReminder]
                    })
                  }}
                  className="mt-2 text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Reminder</span>
                </button>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowAddEventModal(false)
                  resetNewEventForm()
                }}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddEvent}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Event Detail/Edit Modal */}
      {showEventDetailModal && editingEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Event Details</h2>
                <p className="text-sm text-gray-600 mt-1">{editingEvent.group}</p>
              </div>
              <button
                onClick={() => {
                  setShowEventDetailModal(false)
                  setEditingEvent(null)
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs text-gray-600 mb-1">Title</label>
                <input
                  type="text"
                  value={editingEvent.title}
                  onChange={(e) => setEditingEvent({ ...editingEvent, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Date</label>
                  <input
                    type="date"
                    value={editingEvent.date}
                    onChange={(e) => setEditingEvent({ ...editingEvent, date: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Time</label>
                  <input
                    type="time"
                    value={editingEvent.time || ''}
                    onChange={(e) => setEditingEvent({ ...editingEvent, time: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Amount if applicable */}
              {editingEvent.amount !== undefined && (
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Amount</label>
                  <input
                    type="number"
                    value={editingEvent.amount}
                    onChange={(e) => setEditingEvent({ ...editingEvent, amount: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              )}

              {/* Status */}
              <div>
                <label className="block text-xs text-gray-600 mb-1">Status</label>
                <select
                  value={editingEvent.status}
                  onChange={(e) => setEditingEvent({ ...editingEvent, status: e.target.value as CalendarEvent['status'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              {/* Reminders */}
              <div>
                <label className="block text-xs text-gray-600 mb-2">Reminders</label>
                <div className="space-y-2">
                  {editingEvent.reminders.map((reminder, index) => (
                    <div key={reminder.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        {reminder.type === 'email' && <Mail className="w-4 h-4 text-blue-600" />}
                        {reminder.type === 'push' && <Bell className="w-4 h-4 text-green-600" />}
                        {reminder.type === 'sms' && <Smartphone className="w-4 h-4 text-purple-600" />}
                        <span className="text-sm">
                          {reminder.type.charAt(0).toUpperCase() + reminder.type.slice(1)} - {
                            reminder.timing >= 1440 ? `${reminder.timing / 1440} day(s) before` :
                            reminder.timing >= 60 ? `${reminder.timing / 60} hour(s) before` :
                            `${reminder.timing} minutes before`
                          }
                        </span>
                      </div>
                      <button
                        onClick={() => handleRemoveReminder(editingEvent, reminder.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex space-x-2">
                  <button
                    onClick={() => handleAddReminder(editingEvent, 'email', 60)}
                    className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                  >
                    + Email
                  </button>
                  <button
                    onClick={() => handleAddReminder(editingEvent, 'push', 15)}
                    className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200"
                  >
                    + Push
                  </button>
                  <button
                    onClick={() => handleAddReminder(editingEvent, 'sms', 1440)}
                    className="px-3 py-1 text-xs bg-purple-100 text-purple-700 rounded hover:bg-purple-200"
                  >
                    + SMS
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-between">
              <button
                onClick={() => handleDeleteEvent(editingEvent.id)}
                className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowEventDetailModal(false)
                    setEditingEvent(null)
                  }}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateEvent}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}