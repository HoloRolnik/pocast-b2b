import { StyleTemplate, StyleCategory } from '@/types';

export const styleTemplates: StyleTemplate[] = [
  // Professional
  {
    id: 'corporate-briefing',
    category: 'Professional',
    name: 'Corporate Briefing',
    description: 'Formal, authoritative tone for executive communications',
    defaultPrompt: 'Professional and concise, suitable for C-suite audience. Focus on key insights and actionable takeaways.',
  },
  {
    id: 'executive-summary',
    category: 'Professional',
    name: 'Executive Summary',
    description: 'High-level overview for decision makers',
    defaultPrompt: 'Strategic and focused, highlighting critical points and recommendations for leadership.',
  },
  {
    id: 'investor-update',
    category: 'Professional',
    name: 'Investor Update',
    description: 'Financial and growth-focused communication',
    defaultPrompt: 'Clear, confident presentation of performance metrics and future outlook.',
  },

  // Educational
  {
    id: 'tutorial',
    category: 'Educational',
    name: 'Tutorial',
    description: 'Step-by-step instructional content',
    defaultPrompt: 'Patient and clear explanations, breaking down complex topics into digestible segments.',
  },
  {
    id: 'explainer',
    category: 'Educational',
    name: 'Explainer',
    description: 'Making complex topics accessible',
    defaultPrompt: 'Engaging and informative, using analogies and examples to clarify concepts.',
  },
  {
    id: 'deep-dive',
    category: 'Educational',
    name: 'Deep Dive Analysis',
    description: 'Comprehensive exploration of a topic',
    defaultPrompt: 'Thorough and analytical, covering all aspects with expert-level insights.',
  },

  // Conversational
  {
    id: 'casual-discussion',
    category: 'Conversational',
    name: 'Casual Discussion',
    description: 'Friendly, approachable conversation style',
    defaultPrompt: 'Warm and engaging, like two colleagues chatting over coffee.',
  },
  {
    id: 'interview-style',
    category: 'Conversational',
    name: 'Interview Style',
    description: 'Q&A format with natural flow',
    defaultPrompt: 'Dynamic back-and-forth with thoughtful questions and insightful answers.',
  },
  {
    id: 'fireside-chat',
    category: 'Conversational',
    name: 'Fireside Chat',
    description: 'Intimate, reflective discussion',
    defaultPrompt: 'Relaxed and personal, sharing stories and authentic perspectives.',
  },

  // Marketing
  {
    id: 'product-launch',
    category: 'Marketing',
    name: 'Product Launch',
    description: 'Exciting announcement of new offerings',
    defaultPrompt: 'Enthusiastic and compelling, highlighting key features and benefits.',
  },
  {
    id: 'customer-success',
    category: 'Marketing',
    name: 'Customer Success Story',
    description: 'Showcasing real customer achievements',
    defaultPrompt: 'Inspiring narrative focusing on transformation and results.',
  },
  {
    id: 'brand-story',
    category: 'Marketing',
    name: 'Brand Story',
    description: 'Company mission and values narrative',
    defaultPrompt: 'Authentic and emotional, connecting purpose with audience values.',
  },

  // News
  {
    id: 'industry-update',
    category: 'News',
    name: 'Industry Update',
    description: 'Latest developments in your sector',
    defaultPrompt: 'Timely and informative, providing context and implications.',
  },
  {
    id: 'company-announcement',
    category: 'News',
    name: 'Company Announcement',
    description: 'Official organizational news',
    defaultPrompt: 'Clear and professional, balancing excitement with credibility.',
  },
  {
    id: 'market-analysis',
    category: 'News',
    name: 'Market Analysis',
    description: 'Trends and competitive landscape',
    defaultPrompt: 'Data-driven insights with strategic perspective.',
  },

  // Internal
  {
    id: 'team-update',
    category: 'Internal',
    name: 'Team Update',
    description: 'Regular team communications',
    defaultPrompt: 'Collaborative and transparent, keeping everyone aligned and motivated.',
  },
  {
    id: 'training-module',
    category: 'Internal',
    name: 'Training Module',
    description: 'Employee education content',
    defaultPrompt: 'Clear instructions with practical examples and best practices.',
  },
  {
    id: 'policy-briefing',
    category: 'Internal',
    name: 'Policy Briefing',
    description: 'Explaining organizational policies',
    defaultPrompt: 'Straightforward and helpful, focusing on what employees need to know.',
  },
];

export const styleCategories: StyleCategory[] = [
  'Professional',
  'Educational',
  'Conversational',
  'Marketing',
  'News',
  'Internal',
];

export const getStylesByCategory = (category: StyleCategory): StyleTemplate[] => {
  return styleTemplates.filter(style => style.category === category);
};

export const getStyleById = (id: string): StyleTemplate | undefined => {
  return styleTemplates.find(style => style.id === id);
};

export const defaultStyle = 'casual-discussion';
