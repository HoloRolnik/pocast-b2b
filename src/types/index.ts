// Language Types
export interface Language {
  code: string;
  name: string;
  flag: string;
  region?: string;
}

// Style Types
export interface StyleTemplate {
  id: string;
  category: StyleCategory;
  name: string;
  description: string;
  defaultPrompt: string;
}

export type StyleCategory =
  | 'Professional'
  | 'Educational'
  | 'Conversational'
  | 'Marketing'
  | 'News'
  | 'Internal';

// Voice Types
export interface Voice {
  id: string;
  name: string;
  gender: 'male' | 'female';
  age: 'young-adult' | 'adult' | 'mature';
  accent: string;
  description: string;
  previewUrl: string;
  languages: string[];
  avatar?: string;
}

export type VoiceMode = 'solo' | 'duet';

export type ConversationType = 'discussion' | 'interview' | 'debate';

// Generator State
export interface GeneratorState {
  language: string;
  style: {
    template: string;
    customPrompt: string;
  };
  voiceMode: VoiceMode;
  voices: {
    hostA: string;
    hostB?: string;
    conversationType?: ConversationType;
  };
  length: number;
  content: ContentInput;
}

export interface ContentInput {
  type: 'upload' | 'url' | 'script' | 'guided';
  files?: File[];
  url?: string;
  script?: string;
  guidedData?: GuidedFormData;
}

export interface GuidedFormData {
  companyName: string;
  productDescription: string;
  targetAudience: string;
  keyMessages: string[];
  podcastGoal: string;
  callToAction: string;
  additionalContext?: string;
}

// Podcast Types
export interface Podcast {
  id: string;
  title: string;
  description: string;
  duration: number;
  audioUrl: string;
  createdAt: string;
  status: PodcastStatus;
  language: string;
  style: string;
  voiceMode: VoiceMode;
}

export type PodcastStatus = 'processing' | 'completed' | 'failed';

// Pricing Types
export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  priceYearly: number;
  minutes: number | 'unlimited';
  voices: number | 'all';
  languages: number | 'all';
  features: string[];
  popular?: boolean;
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  plan: string;
  minutesUsed: number;
  minutesLimit: number;
}

// API Types
export interface GenerateRequest {
  language: string;
  style: {
    template: string;
    customPrompt?: string;
  };
  voiceMode: VoiceMode;
  voices: {
    hostA: string;
    hostB?: string;
    conversationType?: ConversationType;
  };
  length: number;
  content: {
    type: string;
    data: string;
  };
}

export interface GenerateResponse {
  id: string;
  status: PodcastStatus;
  estimatedTime?: number;
}

export interface UploadResponse {
  fileId: string;
  fileName: string;
  extractedText?: string;
}

// Feature Types
export interface Feature {
  icon: string;
  title: string;
  description: string;
}

// Use Case Types
export interface UseCase {
  id: string;
  title: string;
  description: string;
  icon: string;
  examples: string[];
}

// FAQ Types
export interface FAQItem {
  question: string;
  answer: string;
}
