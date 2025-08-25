"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  ChevronRight, 
  Cloud, 
  Users, 
  ShoppingCart, 
  BarChart3, 
  Zap,
  Building2,
  Shield,
  Smartphone,
  CreditCard,
  UserCheck,
  TrendingUp,
  Brain,
  Globe,
  Rocket
} from 'lucide-react'

interface Phase {
  id: string
  title: string
  quarter: string
  theme: string
  icon: React.ReactNode
  color: string
  progress: number
  modules: Module[]
  keyDeliverables: string[]
  targetStores: number
}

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
    icon: <Cloud className="w-6 h-6" />,
    color: 'blue',
    progress: 0,
    targetStores: 10,
    modules: [
      { name: 'Cloud Infrastructure (AWS/Edge)', status: 'planned', priority: 'high' },
      { name: 'AI-Enhanced IAM', status: 'planned', priority: 'high' },
      { name: 'Franchise Portal', status: 'planned', priority: 'high' },
      { name: 'Intelligent POS System', status: 'planned', priority: 'high' },
    ],
    keyDeliverables: [
      'Multi-region cloud setup with edge computing',
      'AI-powered authentication with biometrics',
      'Franchise management portal',
      'Computer vision POS system',
      'Core AI/ML platform deployment'
    ]
  },
  {
    id: 'phase2',
    title: 'Phase 2: Intelligent Customer Experience',
    quarter: 'Q3-Q4 2026',
    theme: 'Launch Customer-Facing AI Applications',
    icon: <Smartphone className="w-6 h-6" />,
    color: 'green',
    progress: 0,
    targetStores: 100,
    modules: [
      { name: 'AI Customer Mobile App', status: 'planned', priority: 'high' },
      { name: 'Smart Digital Wallet', status: 'planned', priority: 'high' },
      { name: 'Predictive Loyalty Program', status: 'planned', priority: 'medium' },
      { name: 'AI CRM/CDP Platform', status: 'planned', priority: 'high' },
    ],
    keyDeliverables: [
      'AI-powered customer app with personalization',
      'Digital wallet with ML fraud detection',
      'Predictive loyalty rewards',
      'Customer data platform with 95% accuracy',
      'Real-time recommendation engine'
    ]
  },
  {
    id: 'phase3',
    title: 'Phase 3: Autonomous Operations',
    quarter: 'Q1-Q2 2027',
    theme: 'Enable AI-Driven Operational Excellence',
    icon: <Building2 className="w-6 h-6" />,
    color: 'purple',
    progress: 0,
    targetStores: 300,
    modules: [
      { name: 'AI HR Management', status: 'planned', priority: 'medium' },
      { name: 'Intelligent Employee Assistant', status: 'planned', priority: 'medium' },
      { name: 'Advanced POS Features', status: 'planned', priority: 'high' },
      { name: 'Predictive Inventory', status: 'planned', priority: 'high' },
    ],
    keyDeliverables: [
      'AI-augmented HR system',
      'Smart employee scheduling',
      'Checkout-free POS option',
      '30% waste reduction via AI',
      'Automated compliance monitoring'
    ]
  },
  {
    id: 'phase4',
    title: 'Phase 4: Global Scale & Innovation',
    quarter: 'Q3-Q4 2027',
    theme: 'Scale Globally with Advanced AI',
    icon: <Globe className="w-6 h-6" />,
    color: 'orange',
    progress: 0,
    targetStores: 500,
    modules: [
      { name: 'AutoML Analytics Platform', status: 'planned', priority: 'high' },
      { name: 'Real-time Predictions', status: 'planned', priority: 'high' },
      { name: 'Autonomous Franchise Features', status: 'planned', priority: 'medium' },
      { name: 'AI Localization', status: 'planned', priority: 'high' },
    ],
    keyDeliverables: [
      'Self-optimizing analytics',
      'Real-time operational predictions',
      'Autonomous franchise management',
      'AI-powered global expansion',
      'Quantum-resistant security'
    ]
  },
  {
    id: 'phase5',
    title: 'Phase 5: Future Technologies',
    quarter: '2028+',
    theme: 'Explore Next-Gen Capabilities',
    icon: <Rocket className="w-6 h-6" />,
    color: 'indigo',
    progress: 0,
    targetStores: 1000,
    modules: [
      { name: 'Metaverse Integration', status: 'planned', priority: 'low' },
      { name: 'Robotics Automation', status: 'planned', priority: 'low' },
      { name: '6G Network Optimization', status: 'planned', priority: 'low' },
      { name: 'Sustainable AI Operations', status: 'planned', priority: 'medium' },
    ],
    keyDeliverables: [
      'Virtual store experiences',
      'Automated store operations',
      'Ultra-low latency services',
      'Carbon-neutral AI computing',
      'Brain-computer interfaces (experimental)'
    ]
  }
]

const techStack = {
  backend: ['Java 21 (Spring Boot 4)', 'Python 3.13 (FastAPI)', 'Node.js 22 (NestJS)', 'Rust (Performance)', 'Go 1.22 (Infrastructure)'],
  frontend: ['React 19 + Next.js 15', 'React Native 0.75+', 'TypeScript 6.0', 'PWA with WebGPU', 'Solid.js'],
  databases: ['PostgreSQL 17', 'MongoDB 8', 'Redis 8', 'Elasticsearch 9', 'Snowflake', 'Pinecone/Weaviate'],
  infrastructure: ['AWS (Primary)', 'Azure (DR)', 'Kubernetes 1.30+', 'Docker 25', 'Serverless Framework 4', 'Edge Computing'],
  ai: ['GitHub Copilot X', 'Cursor IDE', 'Amazon CodeWhisperer', 'Hugging Face', 'MLflow', 'OpenAI/Claude APIs']
}

const keyMetrics = [
  { label: 'Development Speed', value: '55% faster', icon: <Zap className="w-4 h-4" /> },
  { label: 'Infrastructure Cost', value: '40% lower', icon: <TrendingUp className="w-4 h-4" /> },
  { label: 'ROI (3 years)', value: '380%', icon: <BarChart3 className="w-4 h-4" /> },
  { label: 'Query Automation', value: '90%', icon: <Brain className="w-4 h-4" /> },
  { label: 'Waste Reduction', value: '30%', icon: <Building2 className="w-4 h-4" /> },
]

export default function RoadmapVisualization() {
  const [selectedPhase, setSelectedPhase] = useState<Phase | null>(null)
  const [viewMode, setViewMode] = useState<'timeline' | 'grid'>('timeline')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Jian Cha Tea - Unity Suite
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            AI-Native Business Management Platform - Implementation Roadmap 2026-2028
          </p>
        </div>

        {/* Key Metrics */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Expected Benefits with 2026 AI Technology</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {keyMetrics.map((metric, index) => (
                <div key={index} className="flex flex-col items-center p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                    {metric.icon}
                    <span className="text-2xl font-bold">{metric.value}</span>
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400 mt-2">{metric.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* View Toggle */}
        <div className="flex justify-center gap-2">
          <Button 
            variant={viewMode === 'timeline' ? 'default' : 'outline'}
            onClick={() => setViewMode('timeline')}
          >
            Timeline View
          </Button>
          <Button 
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            onClick={() => setViewMode('grid')}
          >
            Grid View
          </Button>
        </div>

        {/* Roadmap Phases */}
        {viewMode === 'timeline' ? (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-12 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>
            
            {/* Phases */}
            <div className="space-y-8">
              {roadmapData.map((phase, index) => (
                <div key={phase.id} className="relative flex gap-8">
                  {/* Timeline dot */}
                  <div className={`absolute left-8 w-8 h-8 rounded-full bg-${phase.color}-500 border-4 border-white dark:border-slate-800 shadow-lg flex items-center justify-center`}>
                    {phase.icon}
                  </div>
                  
                  {/* Phase card */}
                  <Card 
                    className={`ml-20 flex-1 cursor-pointer transition-all duration-300 hover:shadow-xl ${
                      selectedPhase?.id === phase.id ? 'ring-2 ring-blue-500' : ''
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
                            {phase.targetStores}+ stores
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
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
                            <li className="text-blue-600 dark:text-blue-400 font-medium">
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
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {roadmapData.map((phase) => (
              <Card 
                key={phase.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-xl ${
                  selectedPhase?.id === phase.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedPhase(phase)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-lg bg-${phase.color}-100 dark:bg-${phase.color}-900`}>
                      {phase.icon}
                    </div>
                    <Badge variant="outline">{phase.quarter}</Badge>
                  </div>
                  <CardTitle className="mt-4">{phase.title}</CardTitle>
                  <CardDescription>{phase.theme}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Target Stores</span>
                      <span className="font-semibold">{phase.targetStores}+</span>
                    </div>
                    <div className="space-y-2">
                      {phase.modules.slice(0, 3).map((module, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <span className="text-sm">{module.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {module.priority}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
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
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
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
          <Card className="border-2 border-blue-500">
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
                <h3 className="font-semibold text-lg mb-3">Timeline</h3>
                <div className="flex items-center gap-4">
                  <Badge variant="outline" className="text-lg px-4 py-2">
                    {selectedPhase.quarter}
                  </Badge>
                  <span className="text-slate-600 dark:text-slate-400">
                    Target: {selectedPhase.targetStores}+ franchise locations
                  </span>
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
                      <ChevronRight className="w-5 h-5 mt-0.5 text-blue-500 flex-shrink-0" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}