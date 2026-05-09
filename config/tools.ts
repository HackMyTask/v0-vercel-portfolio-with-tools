// config/tools.ts
// Centralized tools configuration

export interface Tool {
  id: string
  name: string
  description: string
  status: 'active' | 'coming-soon'
}

export interface ToolCategory {
  id: string
  name: string
  description: string
  icon: string
  color: string
  tools: Tool[]
}

export const toolCategories: ToolCategory[] = [
  {
    id: 'trading',
    name: 'AI Trading Tools',
    description: 'Automated trading and market analysis tools powered by AI',
    icon: '📈',
    color: 'from-blue-500/20 to-blue-600/20',
    tools: [
      {
        id: 'trading-bot',
        name: 'Trading Bot',
        description: 'Automated trading bot with AI analysis',
        status: 'active',
      },
      {
        id: 'market-analyzer',
        name: 'Market Analyzer',
        description: 'Real-time market data analysis',
        status: 'active',
      },
      {
        id: 'signal-detector',
        name: 'Signal Detector',
        description: 'Trading signal detection system',
        status: 'coming-soon',
      },
    ],
  },
  {
    id: 'content',
    name: 'Content Generation',
    description: 'AI-powered tools for content creation and optimization',
    icon: '✍️',
    color: 'from-purple-500/20 to-purple-600/20',
    tools: [
      {
        id: 'copy-writer',
        name: 'Copy Writer',
        description: 'Generate marketing copy automatically',
        status: 'active',
      },
      {
        id: 'seo-optimizer',
        name: 'SEO Optimizer',
        description: 'Optimize content for search engines',
        status: 'active',
      },
      {
        id: 'headline-generator',
        name: 'Headline Generator',
        description: 'Create engaging headlines',
        status: 'coming-soon',
      },
    ],
  },
  {
    id: 'productivity',
    name: 'Productivity Boost',
    description: 'Tools to enhance productivity and workflow automation',
    icon: '⚡',
    color: 'from-orange-500/20 to-orange-600/20',
    tools: [
      {
        id: 'task-automator',
        name: 'Task Automator',
        description: 'Automate repetitive tasks',
        status: 'active',
      },
      {
        id: 'note-organizer',
        name: 'Note Organizer',
        description: 'Smart note organization system',
        status: 'coming-soon',
      },
      {
        id: 'time-tracker',
        name: 'Time Tracker',
        description: 'AI-powered time tracking',
        status: 'coming-soon',
      },
    ],
  },
  {
    id: 'analytics',
    name: 'Data Analytics',
    description: 'Advanced analytics and data visualization tools',
    icon: '📊',
    color: 'from-green-500/20 to-green-600/20',
    tools: [
      {
        id: 'dashboard',
        name: 'Analytics Dashboard',
        description: 'Real-time analytics dashboard',
        status: 'active',
      },
      {
        id: 'report-gen',
        name: 'Report Generator',
        description: 'Auto-generate detailed reports',
        status: 'active',
      },
      {
        id: 'predictor',
        name: 'Data Predictor',
        description: 'Predictive analytics engine',
        status: 'coming-soon',
      },
    ],
  },
]

// Get category by ID
export function getCategoryById(categoryId: string): ToolCategory | undefined {
  return toolCategories.find((cat) => cat.id === categoryId)
}

// Get tool by category and tool ID
export function getToolById(categoryId: string, toolId: string): Tool | undefined {
  const category = getCategoryById(categoryId)
  return category?.tools.find((tool) => tool.id === toolId)
}

// Get all active tools
export function getActiveTools(): Tool[] {
  return toolCategories.flatMap((cat) =>
    cat.tools.filter((tool) => tool.status === 'active')
  )
}

// Get all tools count
export function getTotalToolsCount(): number {
  return toolCategories.reduce((acc, cat) => acc + cat.tools.length, 0)
}
