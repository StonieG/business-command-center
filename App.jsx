import React, { useState, useEffect } from 'react';

// Agent Registry - ALL 21 Specialized Agents (FULL GOD MODE)
const AGENTS = {
  marketing: [
    {
      id: 'marketing-genius',
      name: 'Marketing Genius',
      icon: '🎯',
      color: 'from-purple-600 to-pink-600',
      description: 'Comprehensive marketing strategy, GTM planning, brand positioning, value propositions',
      capabilities: ['Brand Strategy', 'Market Analysis', 'Competitive Research', 'Value Props', 'GTM Planning'],
      outputs: ['Complete Marketing Strategies', 'Go-to-Market Plans', 'Brand Positioning Frameworks']
    },
    {
      id: 'social-media-strategist',
      name: 'Social Media Strategist',
      icon: '📱',
      color: 'from-blue-600 to-cyan-600',
      description: 'Platform-specific content, viral strategies, 30-day calendars, engagement optimization',
      capabilities: ['Instagram', 'TikTok', 'Facebook', 'X/Twitter', 'Content Calendars', 'Viral Formulas'],
      outputs: ['30-Day Content Calendars', 'Post Packages', 'Growth Strategies']
    },
    {
      id: 'paid-acquisition-agent',
      name: 'Paid Acquisition',
      icon: '💰',
      color: 'from-green-600 to-emerald-600',
      description: 'Paid advertising across Google, Facebook, Instagram, LinkedIn, TikTok with ROAS optimization',
      capabilities: ['Google Ads', 'Facebook Ads', 'LinkedIn Ads', 'TikTok Ads', 'Budget Allocation', 'ROAS Optimization'],
      outputs: ['Campaign Structures', 'Ad Copy', 'Targeting Parameters']
    },
    {
      id: 'email-marketing-agent',
      name: 'Email Marketing',
      icon: '✉️',
      color: 'from-orange-600 to-red-600',
      description: 'Email campaigns, automation workflows, list building, segmentation, deliverability',
      capabilities: ['Drip Campaigns', 'Newsletters', 'Segmentation', 'Automation', 'Deliverability'],
      outputs: ['Email Sequences', 'Templates', 'Automation Workflows']
    },
    {
      id: 'seo-specialist-agent',
      name: 'SEO Specialist',
      icon: '🔍',
      color: 'from-teal-600 to-green-600',
      description: 'Technical SEO audits, keyword strategy, on-page optimization, link building, local SEO',
      capabilities: ['Technical Audits', 'Keyword Strategy', 'On-Page SEO', 'Link Building', 'Local SEO'],
      outputs: ['SEO Roadmaps', 'Keyword Strategies', 'Optimization Plans']
    },
    {
      id: 'video-marketing-agent',
      name: 'Video Marketing',
      icon: '🎬',
      color: 'from-red-600 to-orange-600',
      description: 'Video strategy, YouTube optimization, script writing, distribution planning, video SEO',
      capabilities: ['YouTube Optimization', 'Video SEO', 'Script Writing', 'Thumbnails', 'Distribution'],
      outputs: ['Video Strategies', 'Scripts', 'Distribution Plans']
    },
    {
      id: 'content-strategy-agent',
      name: 'Content Strategy',
      icon: '📝',
      color: 'from-indigo-500 to-blue-600',
      description: 'Content planning, editorial calendars, content pillars, repurposing strategies',
      capabilities: ['Content Pillars', 'Editorial Calendars', 'Content Audits', 'Repurposing', 'Topic Clusters'],
      outputs: ['Content Strategies', 'Editorial Calendars', 'Pillar Content Plans']
    }
  ],
  sales: [
    {
      id: 'sales-enablement-agent',
      name: 'Sales Enablement',
      icon: '🤝',
      color: 'from-indigo-600 to-purple-600',
      description: 'Sales process design, playbooks, pitch decks, objection handling, CRM guidance',
      capabilities: ['Sales Playbooks', 'Pitch Decks', 'Objection Handling', 'CRM Setup', 'Email Templates'],
      outputs: ['Complete Sales Systems', 'Templates', 'Training Materials']
    },
    {
      id: 'customer-success-agent',
      name: 'Customer Success',
      icon: '⭐',
      color: 'from-yellow-600 to-orange-600',
      description: 'Customer onboarding, retention strategies, health scores, churn reduction, NPS tracking',
      capabilities: ['Onboarding Journeys', 'Health Scores', 'Churn Reduction', 'NPS Tracking', 'Upsell Programs'],
      outputs: ['Success Frameworks', 'Retention Strategies', 'Upsell Programs']
    },
    {
      id: 'product-marketing-agent',
      name: 'Product Marketing',
      icon: '🚀',
      color: 'from-violet-600 to-purple-600',
      description: 'Product launches, feature marketing, lifecycle campaigns, competitive battle cards',
      capabilities: ['Launch Planning', 'Go-to-Market', 'Battle Cards', 'Beta Programs', 'Adoption Campaigns'],
      outputs: ['Launch Systems', 'Positioning', 'Adoption Campaigns']
    },
    {
      id: 'pricing-strategy-agent',
      name: 'Pricing Strategy',
      icon: '💎',
      color: 'from-emerald-600 to-teal-600',
      description: 'Pricing models, value-based pricing, competitive analysis, packaging optimization',
      capabilities: ['Pricing Models', 'Value Analysis', 'Competitive Pricing', 'Package Design', 'Margin Optimization'],
      outputs: ['Pricing Frameworks', 'Package Tiers', 'Revenue Models']
    }
  ],
  partnership: [
    {
      id: 'partnership-development-agent',
      name: 'Partnership Development',
      icon: '🔗',
      color: 'from-cyan-600 to-blue-600',
      description: 'Strategic partnerships, affiliate programs, co-marketing, integration partnerships',
      capabilities: ['Partner Identification', 'Outreach Campaigns', 'Co-Marketing', 'Affiliate Programs', 'Integration Partnerships'],
      outputs: ['Partnership Strategies', 'Outreach Templates', 'Integration Plans']
    },
    {
      id: 'community-building-agent',
      name: 'Community Building',
      icon: '👥',
      color: 'from-pink-600 to-rose-600',
      description: 'Community strategy, platform selection, engagement programs, ambassador initiatives',
      capabilities: ['Platform Selection', 'Engagement Programs', 'Referral Systems', 'Ambassador Programs', 'Moderator Training'],
      outputs: ['Community Strategies', 'Engagement Plans', 'Ambassador Initiatives']
    },
    {
      id: 'webinar-events-agent',
      name: 'Webinar & Events',
      icon: '📅',
      color: 'from-amber-600 to-yellow-600',
      description: 'Webinar strategy, event planning, registration funnels, promotion campaigns',
      capabilities: ['Webinar Topics', 'Registration Funnels', 'Promotion Campaigns', 'Presentation Decks', 'Follow-up Sequences'],
      outputs: ['Event Systems', 'Presentation Decks', 'Nurture Sequences']
    },
    {
      id: 'influencer-marketing-agent',
      name: 'Influencer Marketing',
      icon: '🌟',
      color: 'from-rose-500 to-pink-600',
      description: 'Influencer identification, outreach, campaign management, ROI tracking',
      capabilities: ['Influencer Research', 'Outreach Templates', 'Campaign Management', 'Contract Negotiation', 'ROI Tracking'],
      outputs: ['Influencer Lists', 'Campaign Briefs', 'Performance Reports']
    }
  ],
  analytics: [
    {
      id: 'analytics-reporting-agent',
      name: 'Analytics & Reporting',
      icon: '📊',
      color: 'from-slate-600 to-gray-600',
      description: 'GA4 setup, custom dashboards, attribution modeling, data visualization, insight generation',
      capabilities: ['GA4 Setup', 'Custom Dashboards', 'Attribution Modeling', 'Data Visualization', 'Insight Reports'],
      outputs: ['Analytics Frameworks', 'Dashboards', 'Insight Reports']
    },
    {
      id: 'brand-crisis-agent',
      name: 'Brand Crisis',
      icon: '🚨',
      color: 'from-red-700 to-rose-600',
      description: 'Reputation management, PR crisis response, damage control, media strategy',
      capabilities: ['Crisis Scenarios', 'Response Protocols', 'Media Strategy', 'Social Crisis Management', 'Reputation Repair'],
      outputs: ['Crisis Plans', 'Response Protocols', 'Recovery Strategies']
    },
    {
      id: 'the-bizzness',
      name: 'The Bizzness',
      icon: '💼',
      color: 'from-zinc-800 to-slate-700',
      description: 'Business health assessment, crisis intervention, turnaround strategy, revenue recovery',
      capabilities: ['Crisis Assessment', 'Survival Tactics', 'Turnaround Strategy', 'Revenue Recovery', 'Growth Acceleration'],
      outputs: ['Emergency Audits', 'Turnaround Plans', 'Growth Roadmaps'],
      premium: true,
      pricing: { emergency: 2500, turnaround: 7500, growth: 5000 }
    },
    {
      id: 'competitive-intel-agent',
      name: 'Competitive Intel',
      icon: '🕵️',
      color: 'from-gray-700 to-slate-600',
      description: 'Competitor analysis, market intelligence, SWOT analysis, opportunity identification',
      capabilities: ['Competitor Tracking', 'Market Research', 'SWOT Analysis', 'Opportunity Mapping', 'Trend Analysis'],
      outputs: ['Competitive Reports', 'Battle Cards', 'Market Maps']
    }
  ],
  operations: [
    {
      id: 'workflow-analyzer',
      name: 'Workflow Analyzer',
      icon: '⚙️',
      color: 'from-blue-700 to-indigo-600',
      description: 'Business workflow analysis, bottleneck identification, AI automation planning',
      capabilities: ['Workflow Audits', 'Bottleneck ID', 'Automation Opportunities', 'Role Assessment', 'Process Optimization'],
      outputs: ['Workflow Maps', 'Automation Roadmaps', 'Agent Recommendations']
    },
    {
      id: 'frontend-god',
      name: 'Frontend God',
      icon: '🎨',
      color: 'from-fuchsia-600 to-pink-600',
      description: 'Elite frontend development, web apps, dashboards, WordPress security audits',
      capabilities: ['Web Apps', 'Landing Pages', 'Dashboards', 'WP Security Audits', 'Performance Optimization'],
      outputs: ['Production Code', 'UI/UX Designs', 'Security Audits']
    },
    {
      id: 'worktree-management',
      name: 'Worktree Management',
      icon: '🌳',
      color: 'from-green-700 to-emerald-600',
      description: 'Git worktree management for parallel SPEC development with isolated workspaces',
      capabilities: ['Parallel Development', 'Isolated Workspaces', 'Branch Management', 'Context Switching', 'SPEC Workflows'],
      outputs: ['Worktree Configs', 'Branch Strategies', 'Development Workflows']
    },
    {
      id: 'business-command-center',
      name: 'Command Center',
      icon: '🎛️',
      color: 'from-purple-700 to-indigo-600',
      description: 'Master AI orchestrator that coordinates all agents for integrated solutions',
      capabilities: ['Agent Coordination', 'SPEC Planning', 'Multi-Agent Deployment', 'Integration', 'Delivery'],
      outputs: ['Integrated Solutions', 'Coordinated Strategies', 'Unified Deliverables'],
      premium: true
    }
  ]
};

// SPEC Workflow Templates
const SPEC_TEMPLATES = {
  transformation: {
    name: 'Business Transformation',
    agents: ['the-bizzness', 'analytics-reporting-agent', 'workflow-analyzer', 'marketing-genius', 'social-media-strategist', 'sales-enablement-agent', 'customer-success-agent', 'pricing-strategy-agent'],
    description: 'Complete business overhaul with crisis assessment, strategy, and execution'
  },
  launch: {
    name: 'Product Launch',
    agents: ['product-marketing-agent', 'marketing-genius', 'social-media-strategist', 'email-marketing-agent', 'paid-acquisition-agent', 'webinar-events-agent', 'influencer-marketing-agent'],
    description: 'Full-scale product launch with positioning, content, and campaigns'
  },
  crisis: {
    name: 'Crisis Intervention',
    agents: ['the-bizzness', 'analytics-reporting-agent', 'brand-crisis-agent', 'sales-enablement-agent', 'email-marketing-agent', 'competitive-intel-agent'],
    description: 'Emergency response with assessment, reputation management, and recovery'
  },
  growth: {
    name: 'Growth Acceleration',
    agents: ['marketing-genius', 'paid-acquisition-agent', 'seo-specialist-agent', 'email-marketing-agent', 'content-strategy-agent', 'analytics-reporting-agent', 'pricing-strategy-agent'],
    description: 'Multi-channel growth engine for rapid revenue scaling'
  },
  community: {
    name: 'Community & Brand',
    agents: ['community-building-agent', 'social-media-strategist', 'webinar-events-agent', 'email-marketing-agent', 'influencer-marketing-agent', 'content-strategy-agent'],
    description: 'Build engaged community and brand presence from scratch'
  },
  fullStack: {
    name: '🔥 FULL STACK DEPLOY',
    agents: 'ALL',
    description: 'Deploy ALL 21 agents for maximum firepower - GOD MODE ACTIVATED'
  }
};

// Philosopher Framework Component
function PhilosopherFramework({ onComplete }) {
  const [phase, setPhase] = useState(0);
  const [analyses, setAnalyses] = useState({
    assumptions: '',
    whys: '',
    alternatives: '',
    tradeoffs: '',
    biases: ''
  });

  const phases = [
    { name: 'Assumption Audit', icon: '🔍', description: 'Surface and validate hidden assumptions about the business decision', key: 'assumptions' },
    { name: 'First Principles', icon: '🧠', description: 'Apply Five Whys to identify root causes', key: 'whys' },
    { name: 'Alternatives', icon: '🔀', description: 'Generate 2-3 distinct strategic approaches', key: 'alternatives' },
    { name: 'Trade-off Analysis', icon: '⚖️', description: 'Weighted scoring across criteria', key: 'tradeoffs' },
    { name: 'Bias Check', icon: '🎯', description: 'Verify against cognitive biases', key: 'biases' }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">🏛️</span> Philosopher Framework
      </h3>
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {phases.map((p, i) => (
          <button
            key={i}
            onClick={() => setPhase(i)}
            className={`flex-shrink-0 p-3 rounded-lg transition-all ${
              phase === i
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                : i < phase ? 'bg-green-600/30 text-green-400' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            <div className="text-2xl mb-1">{p.icon}</div>
            <div className="text-xs font-medium whitespace-nowrap">{p.name}</div>
          </button>
        ))}
      </div>
      <div className="bg-slate-800/50 rounded-xl p-4">
        <h4 className="font-semibold text-white mb-2">{phases[phase].name}</h4>
        <p className="text-slate-400 text-sm mb-4">{phases[phase].description}</p>
        <textarea
          className="w-full h-32 bg-slate-900 border border-slate-600 rounded-lg p-3 text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none resize-none"
          placeholder={`Enter your ${phases[phase].name.toLowerCase()} analysis...`}
          value={analyses[phases[phase].key]}
          onChange={(e) => setAnalyses({...analyses, [phases[phase].key]: e.target.value})}
        />
        <div className="flex justify-between mt-4">
          <button
            onClick={() => setPhase(Math.max(0, phase - 1))}
            disabled={phase === 0}
            className="px-4 py-2 bg-slate-700 text-white rounded-lg disabled:opacity-50"
          >
            ← Previous
          </button>
          <button
            onClick={() => setPhase(Math.min(phases.length - 1, phase + 1))}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg"
          >
            {phase === phases.length - 1 ? 'Complete' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}

// Agent Card Component
function AgentCard({ agent, onDeploy, isSelected }) {
  return (
    <div
      onClick={() => onDeploy(agent)}
      className={`relative group cursor-pointer rounded-2xl p-5 transition-all duration-300 ${
        isSelected
          ? 'ring-2 ring-white scale-[1.02] shadow-lg shadow-white/10'
          : 'hover:scale-[1.02]'
      }`}
    >
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${agent.color} opacity-90`} />
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <span className="text-4xl">{agent.icon}</span>
          {agent.premium && (
            <span className="bg-yellow-500/20 text-yellow-300 text-xs font-bold px-2 py-1 rounded-full border border-yellow-500/30">
              PREMIUM
            </span>
          )}
          {isSelected && (
            <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded-full">
              ✓ SELECTED
            </span>
          )}
        </div>
        <h3 className="text-white font-bold text-lg mb-1">{agent.name}</h3>
        <p className="text-white/70 text-sm mb-3 line-clamp-2">{agent.description}</p>
        <div className="flex flex-wrap gap-1">
          {agent.capabilities.slice(0, 3).map((cap, i) => (
            <span
              key={i}
              className="bg-white/20 text-white text-xs px-2 py-1 rounded-full"
            >
              {cap}
            </span>
          ))}
          {agent.capabilities.length > 3 && (
            <span className="text-white/50 text-xs px-2 py-1">
              +{agent.capabilities.length - 3} more
            </span>
          )}
        </div>
        {agent.pricing && (
          <div className="mt-3 pt-3 border-t border-white/20">
            <div className="text-white/90 text-xs font-medium">
              Starting at ${agent.pricing.emergency.toLocaleString()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// SPEC Builder Component
function SPECBuilder({ selectedAgents, template, allAgents }) {
  const [specName, setSpecName] = useState('');
  const [objective, setObjective] = useState('');
  const [generated, setGenerated] = useState(null);

  const generateSPEC = () => {
    const id = `SPEC-${Date.now().toString(36).toUpperCase()}`;
    const spec = {
      id,
      name: specName,
      objective,
      agents: selectedAgents.map(a => ({ id: a.id, name: a.name, icon: a.icon })),
      template: template?.name || 'Custom',
      created: new Date().toISOString(),
      status: 'ready'
    };
    setGenerated(spec);
    return spec;
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">📋</span> SPEC Builder
      </h3>
      
      {generated ? (
        <div className="space-y-4">
          <div className="bg-green-600/20 border border-green-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 text-green-400 font-bold mb-2">
              <span>✓</span> SPEC Generated
            </div>
            <div className="text-white font-mono text-sm">{generated.id}</div>
          </div>
          <div className="bg-slate-800 rounded-lg p-4 text-sm text-slate-300 font-mono overflow-auto max-h-48">
            <pre>{JSON.stringify(generated, null, 2)}</pre>
          </div>
          <button
            onClick={() => setGenerated(null)}
            className="w-full bg-slate-700 text-white py-2 rounded-lg hover:bg-slate-600"
          >
            Create Another
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-slate-400 text-sm mb-2">SPEC Name</label>
            <input
              type="text"
              value={specName}
              onChange={(e) => setSpecName(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
              placeholder="e.g., Q1 Growth Campaign"
            />
          </div>
          
          <div>
            <label className="block text-slate-400 text-sm mb-2">Objective</label>
            <textarea
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
              className="w-full h-24 bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none resize-none"
              placeholder="Clear statement of what we're delivering..."
            />
          </div>

          <div>
            <label className="block text-slate-400 text-sm mb-2">
              Selected Agents ({selectedAgents.length}/21)
            </label>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-auto">
              {selectedAgents.map((agent, i) => (
                <span
                  key={i}
                  className="bg-blue-600/30 text-blue-300 px-3 py-1 rounded-full text-sm flex items-center gap-1"
                >
                  {agent.icon} {agent.name}
                </span>
              ))}
              {selectedAgents.length === 0 && (
                <span className="text-slate-500 text-sm">Click agents to select them</span>
              )}
            </div>
          </div>

          <button
            onClick={generateSPEC}
            disabled={!specName || !objective || selectedAgents.length === 0}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            🚀 Generate SPEC
          </button>
        </div>
      )}
    </div>
  );
}

// Workflow Templates Component
function WorkflowTemplates({ onSelect, selected, allAgents }) {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">⚡</span> Quick Workflows
      </h3>
      <div className="space-y-3">
        {Object.entries(SPEC_TEMPLATES).map(([key, template]) => (
          <button
            key={key}
            onClick={() => onSelect(key, template)}
            className={`w-full text-left p-4 rounded-xl transition-all ${
              selected === key
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white ring-2 ring-white/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            } ${key === 'fullStack' ? 'border-2 border-yellow-500/50' : ''}`}
          >
            <div className="font-semibold mb-1">{template.name}</div>
            <div className="text-sm opacity-70">{template.description}</div>
            <div className="text-xs mt-2 opacity-50">
              {template.agents === 'ALL' ? '🔥 ALL 21 agents' : `${template.agents.length} agents`}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Stats Dashboard
function StatsDashboard({ totalAgents, selectedCount }) {
  const workflows = Object.keys(SPEC_TEMPLATES).length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {[
        { label: 'Total Agents', value: totalAgents, icon: '🤖', color: 'from-blue-600 to-cyan-600' },
        { label: 'Workflows', value: workflows, icon: '⚡', color: 'from-purple-600 to-pink-600' },
        { label: 'Selected', value: selectedCount, icon: '✓', color: 'from-green-600 to-emerald-600' },
        { label: 'Revenue', value: '$0', icon: '💰', color: 'from-yellow-600 to-orange-600' }
      ].map((stat, i) => (
        <div
          key={i}
          className={`bg-gradient-to-br ${stat.color} rounded-2xl p-5`}
        >
          <div className="text-3xl mb-2">{stat.icon}</div>
          <div className="text-white/70 text-sm">{stat.label}</div>
          <div className="text-white text-2xl font-bold">{stat.value}</div>
        </div>
      ))}
    </div>
  );
}

// Main App
export default function App() {
  const [activeTab, setActiveTab] = useState('agents');
  const [selectedAgents, setSelectedAgents] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPhilosopher, setShowPhilosopher] = useState(false);

  const allAgents = Object.values(AGENTS).flat();

  const handleAgentSelect = (agent) => {
    setSelectedAgents(prev => {
      const isSelected = prev.find(a => a.id === agent.id);
      if (isSelected) {
        return prev.filter(a => a.id !== agent.id);
      }
      return [...prev, agent];
    });
  };

  const handleTemplateSelect = (key, template) => {
    setSelectedTemplate(key);
    if (template.agents === 'ALL') {
      setSelectedAgents(allAgents);
    } else {
      const templateAgents = template.agents
        .map(id => allAgents.find(a => a.id === id))
        .filter(Boolean);
      setSelectedAgents(templateAgents);
    }
  };

  const clearSelection = () => {
    setSelectedAgents([]);
    setSelectedTemplate(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-2xl">
                🎯
              </div>
              <div>
                <h1 className="text-xl font-bold">Business Command Center</h1>
                <p className="text-slate-400 text-sm">Creative Connect Platform • 21 AI Agents</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowPhilosopher(!showPhilosopher)}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                  showPhilosopher ? 'bg-purple-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                <span>🏛️</span>
                <span>Philosopher</span>
              </button>
              {selectedAgents.length > 0 && (
                <button
                  onClick={clearSelection}
                  className="px-4 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30"
                >
                  Clear ({selectedAgents.length})
                </button>
              )}
              <div className="h-10 w-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center font-bold">
                DC
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            {[
              { id: 'agents', label: 'All Agents', icon: '🤖' },
              { id: 'specs', label: 'SPECs', icon: '📋' },
              { id: 'workflows', label: 'Workflows', icon: '⚡' },
              { id: 'analytics', label: 'Analytics', icon: '📊' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium transition-colors flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'text-white border-b-2 border-blue-500'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <StatsDashboard totalAgents={allAgents.length} selectedCount={selectedAgents.length} />

        {showPhilosopher && (
          <div className="mb-8">
            <PhilosopherFramework />
          </div>
        )}

        <div className="grid grid-cols-12 gap-8">
          {/* Left Sidebar - Workflows & SPEC Builder */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <WorkflowTemplates
              onSelect={handleTemplateSelect}
              selected={selectedTemplate}
              allAgents={allAgents}
            />
            <SPECBuilder
              selectedAgents={selectedAgents}
              template={selectedTemplate ? SPEC_TEMPLATES[selectedTemplate] : null}
              allAgents={allAgents}
            />
          </div>

          {/* Main Content - Agent Grid */}
          <div className="col-span-12 lg:col-span-9">
            {Object.entries(AGENTS).map(([category, agents]) => (
              <div key={category} className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <span>{
                      category === 'marketing' ? '📈' :
                      category === 'sales' ? '💼' :
                      category === 'partnership' ? '🤝' :
                      category === 'analytics' ? '📊' :
                      category === 'operations' ? '⚙️' : '🔧'
                    }</span>
                    {category} ({agents.length})
                  </h2>
                  <button
                    onClick={() => {
                      const categoryAgentIds = agents.map(a => a.id);
                      const allSelected = agents.every(a => selectedAgents.some(s => s.id === a.id));
                      if (allSelected) {
                        setSelectedAgents(prev => prev.filter(a => !categoryAgentIds.includes(a.id)));
                      } else {
                        const newAgents = agents.filter(a => !selectedAgents.some(s => s.id === a.id));
                        setSelectedAgents(prev => [...prev, ...newAgents]);
                      }
                    }}
                    className="text-xs text-blue-400 hover:text-blue-300"
                  >
                    {agents.every(a => selectedAgents.some(s => s.id === a.id)) ? 'Deselect All' : 'Select All'}
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {agents.map(agent => (
                    <AgentCard
                      key={agent.id}
                      agent={agent}
                      onDeploy={handleAgentSelect}
                      isSelected={selectedAgents.some(a => a.id === agent.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/30 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between text-slate-500 text-sm">
            <div>© 2025 Creative Connect Platform. Daniel Condron.</div>
            <div className="flex items-center gap-4">
              <span>GOD MODE: Active</span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
