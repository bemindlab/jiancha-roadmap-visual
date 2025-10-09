/**
 * Executive Dashboard & Roadmap Visualization Component
 * 
 * Comprehensive project oversight dashboard for the Jian Cha Tea Unity Suite implementation.
 * Provides real-time KPI tracking, financial monitoring, risk assessment, and milestone management
 * designed specifically for C-level executives and project stakeholders.
 * 
 * Features:
 * - Real-time executive KPIs with trend analysis
 * - Financial health monitoring (investment, ROI, burn rate)
 * - Interactive milestone tracking and progress indicators
 * - Team performance analytics and retention metrics
 * - Multi-view interface (Executive, Timeline, Financial, Operations)
 * - Risk assessment dashboard with mitigation status
 * - Mobile-responsive design with dark/light mode support
 * 
 * @version 1.0.0
 * @author Jian Cha Tea Technical Team
 * @since December 2024
 */

"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { 
  ChevronRight, 
  Cloud, 
  BarChart3, 
  Zap,
  Building2,
  Smartphone,
  TrendingUp,
  Brain,
  Globe,
  DollarSign,
  Target,
  Users,
  Shield,
  Package,
  Briefcase,
  MapPin,
  Award,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  Activity,
  PieChart,
  ArrowUpRight
} from 'lucide-react'

/**
 * Represents a development phase in the implementation roadmap
 */
interface Phase {
  /** Unique identifier for the phase */
  id: string
  /** Display title of the phase */
  title: string
  /** Target quarter for completion (e.g., "Q1-Q2 2026") */
  quarter: string
  /** Strategic theme description */
  theme: string
  /** React icon component for visual representation */
  icon: React.ReactNode
  /** CSS color class for theming */
  color: string
  /** Completion percentage (0-100) */
  progress: number
  /** List of modules/components in this phase */
  modules: Module[]
  /** Key deliverables and milestones */
  keyDeliverables: string[]
  /** Target number of franchise branches */
  targetBranches: number
  /** Investment amount in THB */
  investment: string
  /** Expected cost savings in THB */
  savings: string
}

/**
 * Represents a module or component within a phase
 */
interface Module {
  name: string
  status: 'completed' | 'in-progress' | 'planned'
  priority: 'high' | 'medium' | 'low'
}

const roadmapData: Phase[] = [
  {
    id: 'phase1',
    title: 'Phase 1: AI-Native Foundation',
    quarter: 'Q1-Q2 2026',
    theme: 'Build Core Infrastructure with AI Integration',
    icon: <Cloud className="w-6 h-6 text-white" />,
    color: 'jianchatea-green',
    progress: 72,
    targetBranches: 125,
    investment: '11.9M THB',
    savings: '2.5M THB',
    modules: [
      { name: 'Core API (Central Orchestrator)', status: 'completed', priority: 'high' },
      { name: 'Franchise Portal Frontend', status: 'completed', priority: 'high' },
      { name: 'Franchise Portal API', status: 'completed', priority: 'high' },
      { name: 'Main Web Platform', status: 'completed', priority: 'high' },
      { name: 'Docker Infrastructure', status: 'completed', priority: 'high' },
      { name: 'Event-Driven Architecture', status: 'completed', priority: 'high' },
      { name: 'Branch Data Management', status: 'completed', priority: 'high' },
      { name: 'POS API Development', status: 'in-progress', priority: 'high' },
      { name: 'Identity & Access Management (IAM)', status: 'in-progress', priority: 'high' },
      { name: 'Unity Suite Portal', status: 'planned', priority: 'high' },
      { name: 'Customer Mobile App', status: 'planned', priority: 'high' },
    ],
    keyDeliverables: [
      '✅ Microservices architecture with event-driven communication',
      '✅ Complete franchise management portal with 5 languages',
      '✅ Docker-based development infrastructure',
      '✅ Central API orchestrator with CQRS patterns',
      '✅ Branch location data management system (21 locations tracked)',
      '🔄 POS system development (75% complete)',
      '🔄 Single Sign-On (SSO) across all platforms (60% complete)',
      '📋 Cloud-based deployment with Kubernetes',
      '📋 Unity Suite administrative portal'
    ]
  },
  {
    id: 'phase2',
    title: 'Phase 2: Smart Customer Experience',
    quarter: 'Q3-Q4 2026',
    theme: 'Launch Customer-Facing AI Applications',
    icon: <Smartphone className="w-6 h-6 text-white" />,
    color: 'jianchatea-brown',
    progress: 0,
    targetBranches: 75,
    investment: '13.1M THB',
    savings: '24.0M THB',
    modules: [
      { name: 'Customer Mobile App', status: 'planned', priority: 'high' },
      { name: 'Payment & Wallet Service', status: 'planned', priority: 'high' },
      { name: 'CRM/CDP System', status: 'planned', priority: 'high' },
      { name: 'Loyalty & Rewards Program', status: 'planned', priority: 'high' },
    ],
    keyDeliverables: [
      'Native mobile app with digital wallet',
      'PCI DSS Level 1 compliant payments',
      '360-degree customer view platform',
      'Omnichannel loyalty program',
      'AI-powered personalization engine'
    ]
  },
  {
    id: 'phase3',
    title: 'Phase 3: Autonomous Operations',
    quarter: 'Q1-Q2 2027',
    theme: 'Enable AI-Driven Operational Excellence',
    icon: <Building2 className="w-6 h-6 text-white" />,
    color: 'jianchatea-cream',
    progress: 0,
    targetBranches: 150,
    investment: '12.0M THB',
    savings: '57.5M THB',
    modules: [
      { name: 'HR Management System', status: 'planned', priority: 'medium' },
      { name: 'Employee Mobile App', status: 'planned', priority: 'medium' },
      { name: 'Advanced POS Features', status: 'planned', priority: 'high' },
      { name: 'Inventory Management AI', status: 'planned', priority: 'high' },
    ],
    keyDeliverables: [
      'Multi-country payroll & compliance',
      'GPS-verified time & attendance',
      'Predictive inventory management',
      'Kitchen display system integration',
      'Automated task management system'
    ]
  },
  {
    id: 'phase4',
    title: 'Phase 4: Global Intelligence',
    quarter: 'Q3-Q4 2027',
    theme: 'Scale Globally with Advanced AI',
    icon: <Globe className="w-6 h-6 text-white" />,
    color: 'jianchatea-green',
    progress: 0,
    targetBranches: 150,
    investment: '10.8M THB',
    savings: '84.1M THB',
    modules: [
      { name: 'Analytics & Reporting Platform', status: 'planned', priority: 'high' },
      { name: 'Business Intelligence Suite', status: 'planned', priority: 'high' },
      { name: 'Global Compliance Engine', status: 'planned', priority: 'high' },
      { name: 'Post-Quantum Security', status: 'planned', priority: 'high' },
    ],
    keyDeliverables: [
      'Enterprise analytics with AutoML',
      'Real-time operational dashboards',
      'Global regulatory compliance (100+ countries)',
      'Post-quantum cryptography implementation',
      'Self-service analytics platform'
    ]
  }
]

const techStack = {
  backend: ['Node.js 22 (NestJS 11)', 'TypeScript 5.7', 'Python 3.13 (FastAPI)', 'Go 1.22 (Infrastructure)'],
  frontend: ['Next.js 15.5.2 + React 19', 'React Native 0.75+', 'TypeScript 5.7', 'Tailwind CSS 4', 'shadcn/ui'],
  databases: ['PostgreSQL 17', 'Redis 8', 'Apache Kafka 4.0', 'MongoDB 8', 'Elasticsearch 9', 'Pinecone/Weaviate'],
  infrastructure: ['Docker & Docker Compose', 'Kubernetes 1.30+', 'AWS/GCP Multi-cloud', 'Nginx Load Balancer', 'MinIO S3 Storage'],
  monitoring: ['Prometheus & Grafana', 'ELK Stack', 'Health Checks', 'Event Sourcing', 'CQRS Pattern'],
  ai: ['GitHub Copilot X', 'Cursor IDE', 'OpenAI/Claude APIs', 'Vector Databases', 'AutoML Analytics']
}

const keyMetrics = [
  { label: 'Operational Efficiency', value: '55% reduction', icon: <Zap className="w-4 h-4" /> },
  { label: 'System Reliability', value: '99.99% uptime', icon: <Shield className="w-4 h-4" /> },
  { label: 'ROI (3 years)', value: '380%', icon: <BarChart3 className="w-4 h-4" /> },
  { label: 'AI Accuracy', value: '95%+', icon: <Brain className="w-4 h-4" /> },
  { label: 'Customer NPS', value: '>80', icon: <Users className="w-4 h-4" /> },
]

const investmentData = {
  totalInvestment: '47.8M THB ($1.49M USD)',
  breakEven: 'Q2 2028',
  yearOneROI: '-9.2M THB',
  yearTwoROI: '-2.6M THB',
  threeYearROI: '380%',
  fiveYearValuation: '$150M-600M',
  currentPhase: 'Foundation (65% Complete)',
  nextMilestone: 'Q1 2026 Pilot Launch'
}

const revenueStreams = [
  { name: 'Operational Cost Reduction', percentage: 35, category: 'savings' },
  { name: 'Labor Efficiency Gains', percentage: 25, category: 'savings' },
  { name: 'Inventory Waste Reduction', percentage: 15, category: 'savings' },
  { name: 'Transaction Processing Savings', percentage: 10, category: 'savings' },
  { name: 'Marketing Optimization', percentage: 8, category: 'efficiency' },
  { name: 'Supply Chain Optimization', percentage: 4, category: 'efficiency' },
  { name: 'Energy & Resource Savings', percentage: 2, category: 'efficiency' },
  { name: 'Compliance Cost Reduction', percentage: 1, category: 'efficiency' }
]

const expansionTimeline = [
  { quarter: 'Q1 2026', region: 'Foundation Pilot (10 stores)', branches: 10, status: 'planned' },
  { quarter: 'Q2 2026', region: 'Thailand Expansion', branches: 90, status: 'planned' },
  { quarter: 'Q3 2026', region: 'Singapore & Malaysia', branches: 25, status: 'planned' },
  { quarter: 'Q4 2026', region: 'Multi-Country Expansion', branches: 75, status: 'planned' },
  { quarter: 'Q1 2027', region: 'Greater China', branches: 50, status: 'planned' },
  { quarter: 'Q2 2027', region: 'North America', branches: 100, status: 'planned' },
  { quarter: 'Q3 2027', region: 'Europe Entry', branches: 100, status: 'planned' },
  { quarter: 'Q4 2027', region: 'Global Platform', branches: 50, status: 'planned' }
]

// Current branch status data (updated from branches-import.csv)
const currentBranchStatus = {
  total: 21,
  active: 17,
  inactive: 3,
  training: 1,
  countries: {
    'TH': { total: 18, active: 17, inactive: 0, training: 1 },
    'SG': { total: 3, active: 1, inactive: 2, training: 0 }
  },
  recentUpdates: [
    { location: 'Singapore branches', change: 'Status updated to inactive', date: 'Dec 2024' },
    { location: 'Branch data format', change: 'Standardized CSV structure', date: 'Dec 2024' },
    { location: 'Owner information', change: 'Data cleanup completed', date: 'Dec 2024' }
  ]
}

// Executive KPI data
const executiveKPIs = {
  development: {
    completion: 72,
    trend: 'up',
    change: 7,
    status: 'on-track'
  },
  financial: {
    burnRate: '2.8M THB/month',
    runway: '18 months',
    roi: '380%',
    trend: 'up'
  },
  milestones: {
    completed: 9,
    total: 12,
    upcoming: 3,
    overdue: 0
  },
  team: {
    productivity: 94,
    satisfaction: 87,
    retention: 96,
    velocity: 85
  }
}

const riskAssessment = [
  { category: 'Technical', level: 'Low', impact: 'Medium', mitigation: '95% Complete' },
  { category: 'Financial', level: 'Low', impact: 'High', mitigation: 'On Budget' },
  { category: 'Timeline', level: 'Medium', impact: 'High', mitigation: 'Monitoring' },
  { category: 'Market', level: 'Low', impact: 'Medium', mitigation: 'Validated' }
]

export default function RoadmapVisualization() {
  const [selectedPhase, setSelectedPhase] = useState<Phase | null>(null)
  const [viewMode, setViewMode] = useState<'executive' | 'timeline' | 'financial' | 'operations'>('executive')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4 md:p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Executive Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">
              Jian Cha Tea Unity Suite
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mt-1">
              Executive Dashboard - Global Franchise Operations Platform
            </p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-600 dark:text-slate-400">Live Status</span>
              </div>
              <span className="text-slate-400">•</span>
              <span className="text-sm text-slate-600 dark:text-slate-400">Last updated: Dec 2024</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 items-start">
            <div className="flex flex-col sm:flex-row gap-3">
              <Badge variant="outline" className="px-4 py-2 text-sm">
                <Calendar className="w-4 h-4 mr-2" />
                Q1 2026 Launch
              </Badge>
              <Badge variant="default" className="px-4 py-2 bg-green-600 text-white">
                <Activity className="w-4 h-4 mr-2" />
                {investmentData.currentPhase}
              </Badge>
            </div>
            <ThemeToggle />
          </div>
        </div>

        {/* Executive KPI Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {/* Development Progress */}
          <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Development Progress
                </CardTitle>
                <div className="flex items-center gap-1">
                  <ArrowUpRight className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-green-600 font-medium">+{executiveKPIs.development.change}%</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center gap-3">
                <div className="relative w-16 h-16">
                  <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="m18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-slate-200 dark:text-slate-700"
                    />
                    <path
                      d="m18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray={`72, 100`}
                      className="text-green-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-slate-900 dark:text-white">
                      72%
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">Foundation</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Phase 1 - 72% Complete</p>
                  <div className="flex items-center gap-1 mt-1">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    <span className="text-xs text-green-600">Branch Data Updated</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Financial Health */}
          <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Financial Health
                </CardTitle>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-blue-500" />
                  <span className="text-xs text-blue-600 font-medium">Healthy</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {executiveKPIs.financial.burnRate}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Monthly Burn Rate</p>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">{executiveKPIs.financial.runway}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Runway</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-green-600">{executiveKPIs.financial.roi}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">3Y ROI</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Milestone Progress */}
          <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Milestones
                </CardTitle>
                <div className="flex items-center gap-1">
                  <Target className="w-4 h-4 text-purple-500" />
                  <span className="text-xs text-purple-600 font-medium">Tracking</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">
                    {executiveKPIs.milestones.completed}/{executiveKPIs.milestones.total}
                  </span>
                  <div className="text-right">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Completed</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {Math.round((executiveKPIs.milestones.completed / executiveKPIs.milestones.total) * 100)}% Done
                    </p>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-orange-500" />
                    <span className="text-orange-600">{executiveKPIs.milestones.upcoming} Upcoming</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3 text-red-500" />
                    <span className="text-red-600">{executiveKPIs.milestones.overdue} Overdue</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Team Performance */}
          <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Team Performance
                </CardTitle>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-green-600 font-medium">Excellent</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Productivity</span>
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{executiveKPIs.team.productivity}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${executiveKPIs.team.productivity}%` }}></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{executiveKPIs.team.satisfaction}%</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Satisfaction</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{executiveKPIs.team.retention}%</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Retention</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Metrics */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Expected Benefits with 2026 AI Technology</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {keyMetrics.map((metric, index) => (
                <div key={index} className="flex flex-col items-center p-4 bg-gradient-to-br from-jianchatea-green-50 to-jianchatea-cream-100 dark:from-jianchatea-green-950 dark:to-jianchatea-brown-950 rounded-lg">
                  <div className="flex items-center gap-2 text-jianchatea-green-600 dark:text-jianchatea-green-400">
                    {metric.icon}
                    <span className="text-2xl font-bold">{metric.value}</span>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400 mt-2">{metric.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Modern View Toggle */}
        <div className="flex justify-center">
          <div className="inline-flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
            <Button 
              variant={viewMode === 'executive' ? 'default' : 'ghost'}
              onClick={() => setViewMode('executive')}
              className={`px-6 py-2 text-sm ${viewMode === 'executive' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Executive
            </Button>
            <Button 
              variant={viewMode === 'timeline' ? 'default' : 'ghost'}
              onClick={() => setViewMode('timeline')}
              className={`px-6 py-2 text-sm ${viewMode === 'timeline' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Timeline
            </Button>
            <Button 
              variant={viewMode === 'financial' ? 'default' : 'ghost'}
              onClick={() => setViewMode('financial')}
              className={`px-6 py-2 text-sm ${viewMode === 'financial' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Financial
            </Button>
            <Button 
              variant={viewMode === 'operations' ? 'default' : 'ghost'}
              onClick={() => setViewMode('operations')}
              className={`px-6 py-2 text-sm ${viewMode === 'operations' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
            >
              <Building2 className="w-4 h-4 mr-2" />
              Operations
            </Button>
          </div>
        </div>

        {/* Main Content based on View Mode */}
        {viewMode === 'operations' && (
          <div className="space-y-6">
            {/* Current Branch Status */}
            <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-green-500" />
                  Current Branch Network Status
                </CardTitle>
                <CardDescription>Real-time status of all franchise locations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <Building2 className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">{currentBranchStatus.total}</p>
                    <p className="text-sm text-blue-600 dark:text-blue-500">Total Branches</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                    <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-green-700 dark:text-green-400">{currentBranchStatus.active}</p>
                    <p className="text-sm text-green-600 dark:text-green-500">Active</p>
                  </div>
                  <div className="text-center p-4 bg-red-50 dark:bg-red-950 rounded-lg">
                    <AlertTriangle className="w-8 h-8 text-red-500 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-red-700 dark:text-red-400">{currentBranchStatus.inactive}</p>
                    <p className="text-sm text-red-600 dark:text-red-500">Inactive</p>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                    <Clock className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                    <p className="text-3xl font-bold text-yellow-700 dark:text-yellow-400">{currentBranchStatus.training}</p>
                    <p className="text-sm text-yellow-600 dark:text-yellow-500">Training</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Country Breakdown */}
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3">By Country</h4>
                    <div className="space-y-3">
                      {Object.entries(currentBranchStatus.countries).map(([country, data]) => (
                        <div key={country} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                          <div className="flex items-center gap-3">
                            <Globe className="w-4 h-4 text-slate-500" />
                            <span className="font-medium text-slate-900 dark:text-white">
                              {country === 'TH' ? 'Thailand' : 'Singapore'}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="text-green-600">{data.active} Active</span>
                            {data.inactive > 0 && <span className="text-red-600">{data.inactive} Inactive</span>}
                            {data.training > 0 && <span className="text-yellow-600">{data.training} Training</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Updates */}
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Recent Updates</h4>
                    <div className="space-y-3">
                      {currentBranchStatus.recentUpdates.map((update, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                          <Activity className="w-4 h-4 text-blue-500 mt-0.5" />
                          <div className="flex-1">
                            <p className="font-medium text-slate-900 dark:text-white text-sm">{update.location}</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400">{update.change}</p>
                            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">{update.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Branch Performance Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-500" />
                    Branch Performance Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Operational Efficiency</span>
                      <span className="font-semibold text-slate-900 dark:text-white">81%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '81%' }}></div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="text-center p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                        <p className="text-lg font-bold text-green-700 dark:text-green-400">95%</p>
                        <p className="text-xs text-green-600 dark:text-green-500">Uptime</p>
                      </div>
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                        <p className="text-lg font-bold text-blue-700 dark:text-blue-400">4.2</p>
                        <p className="text-xs text-blue-600 dark:text-blue-500">Avg Rating</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    Growth Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Launch Readiness</span>
                      <span className="font-semibold text-slate-900 dark:text-white">72%</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                        <p className="text-lg font-bold text-yellow-700 dark:text-yellow-400">Q1 2026</p>
                        <p className="text-xs text-yellow-600 dark:text-yellow-500">Target Launch</p>
                      </div>
                      <div className="text-center p-3 bg-purple-50 dark:bg-purple-950 rounded-lg">
                        <p className="text-lg font-bold text-purple-700 dark:text-purple-400">125</p>
                        <p className="text-xs text-purple-600 dark:text-purple-500">Target Branches</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {viewMode === 'executive' && (
          <div className="space-y-6">
            {/* Executive Summary Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Project Status Overview */}
              <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-500" />
                    Project Status Overview
                  </CardTitle>
                  <CardDescription>Current development status and next milestones</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                      <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-1" />
                      <p className="text-2xl font-bold text-green-700 dark:text-green-400">6</p>
                      <p className="text-xs text-green-600 dark:text-green-500">Completed</p>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                      <Clock className="w-6 h-6 text-yellow-500 mx-auto mb-1" />
                      <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-400">4</p>
                      <p className="text-xs text-yellow-600 dark:text-yellow-500">In Progress</p>
                    </div>
                    <div className="text-center p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <Calendar className="w-6 h-6 text-slate-500 mx-auto mb-1" />
                      <p className="text-2xl font-bold text-slate-700 dark:text-slate-300">2</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">Planned</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <span className="font-medium text-slate-900 dark:text-white">Next Milestone</span>
                      <Badge variant="outline" className="text-blue-600 border-blue-600">IAM System - Q1 2025</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <span className="font-medium text-slate-900 dark:text-white">Launch Target</span>
                      <Badge variant="default" className="bg-green-600">Q1 2026 - On Track</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <span className="font-medium text-slate-900 dark:text-white">Branch Network</span>
                      <Badge variant="outline" className="text-green-600 border-green-600">21 Locations Tracked</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Risk Assessment */}
              <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-purple-500" />
                    Risk Assessment
                  </CardTitle>
                  <CardDescription>Current risks and mitigation status</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {riskAssessment.map((risk, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${
                          risk.level === 'Low' ? 'bg-green-500' : 
                          risk.level === 'Medium' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{risk.category}</p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">{risk.impact} Impact</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{risk.level}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{risk.mitigation}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Investment & ROI Summary */}
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-blue-500" />
                  Investment & ROI Summary
                </CardTitle>
                <CardDescription>Financial overview and projections</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">47.8M</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Total Investment (THB)</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">$1.49M USD</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">380%</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">3-Year ROI</p>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">Break-even Q2 2028</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-purple-600">168M</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Projected Savings (THB)</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">2-Year Period</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-orange-600">500+</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Target Locations</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">By Q4 2027</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Technology & Architecture Status */}
            <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-green-500" />
                  Technology & Architecture Status
                </CardTitle>
                <CardDescription>Current infrastructure and development stack</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Backend Services</h3>
                    <div className="space-y-2">
                      {techStack.backend.slice(0, 3).map((tech, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-slate-600 dark:text-slate-400">{tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Frontend Stack</h3>
                    <div className="space-y-2">
                      {techStack.frontend.slice(0, 3).map((tech, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm text-slate-600 dark:text-slate-400">{tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Infrastructure</h3>
                    <div className="space-y-2">
                      {techStack.infrastructure.slice(0, 3).map((tech, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span className="text-sm text-slate-600 dark:text-slate-400">{tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {viewMode === 'timeline' && (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-12 top-0 bottom-0 w-0.5 bg-gradient-to-b from-jianchatea-green-500 to-jianchatea-brown-500"></div>
            
            {/* Phases */}
            <div className="space-y-8">
              {roadmapData.map((phase) => (
                <div key={phase.id} className="relative flex gap-8">
                  {/* Timeline dot */}
                  <div className={`absolute left-8 w-8 h-8 rounded-full ${phase.color === 'jianchatea-green' ? 'bg-jianchatea-green-500' : phase.color === 'jianchatea-brown' ? 'bg-jianchatea-brown-500' : 'bg-jianchatea-cream-500'} border-4 border-white dark:border-slate-800 shadow-lg flex items-center justify-center`}>
                    {phase.icon}
                  </div>
                  
                  {/* Phase card */}
                  <Card 
                    className={`ml-20 flex-1 cursor-pointer transition-all duration-300 hover:shadow-xl ${
                      selectedPhase?.id === phase.id ? 'ring-2 ring-jianchatea-green-500' : ''
                    }`}
                    onClick={() => setSelectedPhase(phase)}
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-2xl">{phase.title}</CardTitle>
                          <CardDescription className="text-lg mt-2">{phase.theme}</CardDescription>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className="text-lg px-3 py-1">
                            {phase.quarter}
                          </Badge>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                            {phase.targetBranches} branches
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Financial Info */}
                      <div className="flex gap-4">
                        <Badge variant="secondary">
                          <DollarSign className="w-3 h-3 mr-1" />
                          Investment: {phase.investment}
                        </Badge>
                        <Badge variant="secondary">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Savings: {phase.savings}
                        </Badge>
                      </div>
                      
                      {/* Modules */}
                      <div className="flex flex-wrap gap-2">
                        {phase.modules.map((module, idx) => (
                          <Badge 
                            key={idx} 
                            variant={module.priority === 'high' ? 'default' : 'secondary'}
                          >
                            {module.name}
                          </Badge>
                        ))}
                      </div>
                      
                      {/* Key Deliverables Preview */}
                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">Key Deliverables:</p>
                        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                          {phase.keyDeliverables.slice(0, 3).map((deliverable, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0" />
                              <span>{deliverable}</span>
                            </li>
                          ))}
                          {phase.keyDeliverables.length > 3 && (
                            <li className="text-jianchatea-green-600 dark:text-jianchatea-green-400 font-medium">
                              +{phase.keyDeliverables.length - 3} more...
                            </li>
                          )}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        )}


        {viewMode === 'financial' && (
          <div className="space-y-6">
            {/* Investment Overview */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Investment & Return Overview</CardTitle>
                <CardDescription>2-Year Financial Projection</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Total Investment</p>
                    <p className="text-2xl font-bold">{investmentData.totalInvestment}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Break-Even Point</p>
                    <p className="text-2xl font-bold">{investmentData.breakEven}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">3-Year ROI</p>
                    <p className="text-2xl font-bold text-jianchatea-green-600">{investmentData.threeYearROI}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Year 1 Returns</p>
                    <p className="text-2xl font-bold text-red-600">{investmentData.yearOneROI}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Year 2 Returns</p>
                    <p className="text-2xl font-bold text-yellow-600">{investmentData.yearTwoROI}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">5-Year Valuation</p>
                    <p className="text-2xl font-bold text-jianchatea-green-600">{investmentData.fiveYearValuation}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cost Savings Breakdown */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Cost Savings Distribution</CardTitle>
                <CardDescription>Projected savings from system implementation by 2027</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {revenueStreams.map((stream, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${stream.category === 'efficiency' ? 'bg-jianchatea-brown-500' : 'bg-jianchatea-green-500'}`} />
                          <span className="font-medium">{stream.name}</span>
                        </div>
                        <span className={`font-bold ${stream.category === 'efficiency' ? 'text-jianchatea-brown-600' : 'text-jianchatea-green-600'}`}>
                          {stream.percentage}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${stream.category === 'efficiency' ? 'bg-gradient-to-r from-jianchatea-brown-400 to-jianchatea-brown-600' : 'bg-gradient-to-r from-jianchatea-green-400 to-jianchatea-green-600'}`}
                          style={{ width: `${stream.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Savings Category Breakdown */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Savings by Category</CardTitle>
                <CardDescription>Direct cost savings vs efficiency improvements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-4 bg-gradient-to-br from-jianchatea-green-50 to-jianchatea-green-100 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Package className="w-5 h-5 text-jianchatea-green-600" />
                      <h3 className="font-semibold text-jianchatea-green-700">Direct Cost Savings</h3>
                    </div>
                    <p className="text-3xl font-bold text-jianchatea-green-600">85%</p>
                    <p className="text-sm text-slate-600 mt-1">Operations, Labor, Inventory</p>
                    <div className="mt-3 space-y-1">
                      <div className="flex justify-between text-sm text-slate-700 dark:text-slate-200">
                        <span>Operational Costs</span>
                        <span className="font-medium">35%</span>
                      </div>
                      <div className="flex justify-between text-sm text-slate-700 dark:text-slate-200">
                        <span>Labor Efficiency</span>
                        <span className="font-medium">25%</span>
                      </div>
                      <div className="flex justify-between text-sm text-slate-700 dark:text-slate-200">
                        <span>Inventory Waste</span>
                        <span className="font-medium">15%</span>
                      </div>
                      <div className="flex justify-between text-sm text-slate-700 dark:text-slate-200">
                        <span>Transaction Costs</span>
                        <span className="font-medium">10%</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-jianchatea-brown-50 to-jianchatea-brown-100 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-5 h-5 text-jianchatea-brown-600" />
                      <h3 className="font-semibold text-jianchatea-brown-700 dark:text-jianchatea-brown-300">Efficiency Gains</h3>
                    </div>
                    <p className="text-3xl font-bold text-jianchatea-brown-600">15%</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">Marketing, Supply Chain, Compliance</p>
                    <div className="mt-3 space-y-1">
                      <div className="flex justify-between text-sm text-slate-700 dark:text-slate-200">
                        <span>Marketing ROI</span>
                        <span className="font-medium">8%</span>
                      </div>
                      <div className="flex justify-between text-sm text-slate-700 dark:text-slate-200">
                        <span>Supply Chain</span>
                        <span className="font-medium">4%</span>
                      </div>
                      <div className="flex justify-between text-sm text-slate-700 dark:text-slate-200">
                        <span>Energy Savings</span>
                        <span className="font-medium">2%</span>
                      </div>
                      <div className="flex justify-between text-sm text-slate-700 dark:text-slate-200">
                        <span>Compliance</span>
                        <span className="font-medium">1%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quarterly Breakdown */}
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Quarterly Investment & Savings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {roadmapData.map((phase) => (
                    <div key={phase.id} className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg">
                      <h3 className="font-semibold mb-3">{phase.quarter}</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-slate-600 dark:text-slate-400">Investment</span>
                          <span className="font-medium">{phase.investment}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-slate-600 dark:text-slate-400">Savings</span>
                          <span className="font-medium text-jianchatea-green-600">{phase.savings}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-slate-600 dark:text-slate-400">Target Branches</span>
                          <span className="font-medium">{phase.targetBranches}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Financial Summary */}
            <Card className="border-2 bg-gradient-to-r from-jianchatea-green-50 to-jianchatea-cream-50 dark:from-slate-800 dark:to-slate-700">
              <CardHeader>
                <CardTitle>Financial Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Total Investment</p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">47.8M THB</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Total Savings (2 yr)</p>
                    <p className="text-2xl font-bold text-jianchatea-green-600">168.1M THB</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Net Position</p>
                    <p className="text-2xl font-bold text-yellow-600">-2.6M THB</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Branches Added</p>
                    <p className="text-2xl font-bold text-jianchatea-brown-600">500</p>
                  </div>
                </div>
                
                {/* Cost Savings Breakdown in THB */}
                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-3 text-slate-900 dark:text-white">2-Year Cost Savings Breakdown (168.1M THB)</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-jianchatea-green-600">Direct Savings: 142.9M THB</p>
                      <ul className="text-xs space-y-1 mt-2 text-slate-600 dark:text-slate-300">
                        <li>• Operational Costs: 58.8M THB</li>
                        <li>• Labor Efficiency: 42.0M THB</li>
                        <li>• Inventory Waste: 25.2M THB</li>
                        <li>• Transaction Costs: 16.8M THB</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-jianchatea-brown-600">Efficiency Gains: 25.2M THB</p>
                      <ul className="text-xs space-y-1 mt-2 text-slate-600 dark:text-slate-300">
                        <li>• Marketing ROI: 13.4M THB</li>
                        <li>• Supply Chain: 6.7M THB</li>
                        <li>• Energy Savings: 3.4M THB</li>
                        <li>• Compliance: 1.7M THB</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {viewMode === 'operations' && (
          <div className="space-y-6">
            {/* Operations Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-blue-500" />
                    System Architecture
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Microservices</span>
                      <Badge variant="default" className="bg-green-600">6 Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 dark:text-slate-400">APIs</span>
                      <Badge variant="default" className="bg-blue-600">4 Deployed</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Databases</span>
                      <Badge variant="default" className="bg-purple-600">PostgreSQL + Redis</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Infrastructure</span>
                      <Badge variant="default" className="bg-orange-600">Docker + K8s</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-500" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-600 dark:text-slate-400">API Response Time</span>
                        <span className="text-sm font-medium text-green-600">&lt; 100ms</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-600 dark:text-slate-400">System Uptime</span>
                        <span className="text-sm font-medium text-green-600">99.9%</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '99%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-slate-600 dark:text-slate-400">Test Coverage</span>
                        <span className="text-sm font-medium text-blue-600">85%</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-purple-500" />
                    Team Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">16</p>
                      <p className="text-xs text-green-600 dark:text-green-400">Active Developers</p>
                    </div>
                    <div className="text-center p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">94%</p>
                      <p className="text-xs text-blue-600 dark:text-blue-400">Velocity</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 dark:bg-purple-950 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">8/12</p>
                      <p className="text-xs text-purple-600 dark:text-purple-400">Sprint Goals</p>
                    </div>
                    <div className="text-center p-3 bg-orange-50 dark:bg-orange-950 rounded-lg">
                      <p className="text-2xl font-bold text-orange-600">96%</p>
                      <p className="text-xs text-orange-600 dark:text-orange-400">Retention</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Geographic Expansion Timeline */}
            <Card className="bg-white dark:bg-slate-900 shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-green-500" />
                  Geographic Rollout Strategy
                </CardTitle>
                <CardDescription>Planned expansion timeline 2026-2027</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {expansionTimeline.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <div className="flex-shrink-0">
                        <Badge variant={idx === 0 ? "default" : "outline"} className={`text-sm ${idx === 0 ? 'bg-green-600' : ''}`}>
                          {item.quarter}
                        </Badge>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-green-500" />
                          <span className="font-semibold text-slate-900 dark:text-white">{item.region}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-blue-500" />
                        <span className="font-bold text-lg text-slate-900 dark:text-white">+{item.branches}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Operational Targets */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-0">
                <CardContent className="p-6 text-center">
                  <Users className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <p className="text-3xl font-bold text-green-700 dark:text-green-400">5M+</p>
                  <p className="text-sm text-green-600 dark:text-green-500">Target Customers</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">By Q4 2027</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-0">
                <CardContent className="p-6 text-center">
                  <Building2 className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">500+</p>
                  <p className="text-sm text-blue-600 dark:text-blue-500">Franchise Locations</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Global Reach</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-0">
                <CardContent className="p-6 text-center">
                  <Package className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                  <p className="text-3xl font-bold text-purple-700 dark:text-purple-400">1M+</p>
                  <p className="text-sm text-purple-600 dark:text-purple-500">Daily Transactions</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Peak Capacity</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 border-0">
                <CardContent className="p-6 text-center">
                  <Award className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                  <p className="text-3xl font-bold text-orange-700 dark:text-orange-400">25K+</p>
                  <p className="text-sm text-orange-600 dark:text-orange-500">Employee Users</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Workforce Scale</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Tech Stack */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>2026 Technology Stack</CardTitle>
            <CardDescription>Leveraging mature AI tools and serverless ecosystem</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(techStack).map(([category, technologies]) => (
                <div key={category} className="space-y-2">
                  <h3 className="font-semibold text-lg capitalize">{category}</h3>
                  <div className="space-y-1">
                    {technologies.map((tech, idx) => (
                      <div key={idx} className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-jianchatea-green-500"></div>
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Selected Phase Details */}
        {selectedPhase && (
          <Card className="border-2 border-jianchatea-green-500">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl">{selectedPhase.title} - Details</CardTitle>
                  <CardDescription className="text-lg mt-2">{selectedPhase.theme}</CardDescription>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedPhase(null)
                  }}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Timeline & Investment</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <Badge variant="outline" className="text-lg px-4 py-2">
                      {selectedPhase.quarter}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-slate-600 dark:text-slate-400">Investment: </span>
                    <span className="font-bold">{selectedPhase.investment}</span>
                  </div>
                  <div>
                    <span className="text-slate-600 dark:text-slate-400">Savings: </span>
                    <span className="font-bold text-jianchatea-green-600">{selectedPhase.savings}</span>
                  </div>
                  <div>
                    <span className="text-slate-600 dark:text-slate-400">Branches: </span>
                    <span className="font-bold">{selectedPhase.targetBranches}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Modules & Systems</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedPhase.modules.map((module, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                      <span className="font-medium">{module.name}</span>
                      <div className="flex gap-2">
                        <Badge variant={module.priority === 'high' ? 'default' : 'secondary'}>
                          {module.priority}
                        </Badge>
                        <Badge variant={
                          module.status === 'completed' ? 'default' :
                          module.status === 'in-progress' ? 'secondary' : 'outline'
                        }>
                          {module.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Key Deliverables</h3>
                <ul className="space-y-2">
                  {selectedPhase.keyDeliverables.map((deliverable, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <ChevronRight className="w-5 h-5 mt-0.5 text-jianchatea-green-500 flex-shrink-0" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Risk & Success Factors */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Success Factors & Competitive Advantages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Key Success Factors</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-jianchatea-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Unified operations across all franchises</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-5 h-5 text-jianchatea-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Real-time synchronization across all systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Globe className="w-5 h-5 text-jianchatea-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Supports 10 to 10,000+ locations seamlessly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-jianchatea-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">5M+ daily transactions capacity</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Team & Resources</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Users className="w-5 h-5 text-jianchatea-brown-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">16-22 team members with AI expertise</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Brain className="w-5 h-5 text-jianchatea-brown-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">25% Agentic Coding AI, 40% full-stack developers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Briefcase className="w-5 h-5 text-jianchatea-brown-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Strategic partnerships with AWS, OpenAI, Stripe</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-jianchatea-brown-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Industry reference by Q1 2027</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}