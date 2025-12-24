'use client';

import { create } from 'zustand';
import { GeneratorState, VoiceMode, ConversationType, ContentInput } from '@/types';
import { defaultLanguage } from '@/constants/languages';
import { defaultStyle } from '@/constants/styles';
import { defaultVoice } from '@/constants/voices';

interface GeneratorStore extends GeneratorState {
  // Actions
  setLanguage: (language: string) => void;
  setStyleTemplate: (template: string) => void;
  setCustomPrompt: (prompt: string) => void;
  setVoiceMode: (mode: VoiceMode) => void;
  setHostA: (voiceId: string) => void;
  setHostB: (voiceId: string) => void;
  setConversationType: (type: ConversationType) => void;
  setLength: (minutes: number) => void;
  setContent: (content: ContentInput) => void;
  reset: () => void;
  isValid: () => boolean;
}

const initialState: GeneratorState = {
  language: defaultLanguage,
  style: {
    template: defaultStyle,
    customPrompt: '',
  },
  voiceMode: 'solo',
  voices: {
    hostA: defaultVoice,
    hostB: undefined,
    conversationType: undefined,
  },
  length: 10,
  content: {
    type: 'guided',
  },
};

export const useGenerator = create<GeneratorStore>((set, get) => ({
  ...initialState,

  setLanguage: (language: string) => {
    set({ language });
  },

  setStyleTemplate: (template: string) => {
    set((state) => ({
      style: { ...state.style, template },
    }));
  },

  setCustomPrompt: (customPrompt: string) => {
    set((state) => ({
      style: { ...state.style, customPrompt },
    }));
  },

  setVoiceMode: (voiceMode: VoiceMode) => {
    set((state) => ({
      voiceMode,
      voices: {
        ...state.voices,
        hostB: voiceMode === 'duet' ? state.voices.hostB : undefined,
        conversationType: voiceMode === 'duet' ? 'discussion' : undefined,
      },
    }));
  },

  setHostA: (voiceId: string) => {
    set((state) => ({
      voices: { ...state.voices, hostA: voiceId },
    }));
  },

  setHostB: (voiceId: string) => {
    set((state) => ({
      voices: { ...state.voices, hostB: voiceId },
    }));
  },

  setConversationType: (conversationType: ConversationType) => {
    set((state) => ({
      voices: { ...state.voices, conversationType },
    }));
  },

  setLength: (length: number) => {
    set({ length });
  },

  setContent: (content: ContentInput) => {
    set({ content });
  },

  reset: () => {
    set(initialState);
  },

  isValid: () => {
    const state = get();

    // Check language
    if (!state.language) return false;

    // Check style
    if (!state.style.template) return false;

    // Check voices
    if (!state.voices.hostA) return false;
    if (state.voiceMode === 'duet' && !state.voices.hostB) return false;

    // Check length
    if (state.length < 1 || state.length > 60) return false;

    // Check content
    const { content } = state;
    if (!content.type) return false;

    switch (content.type) {
      case 'upload':
        if (!content.files || content.files.length === 0) return false;
        break;
      case 'url':
        if (!content.url) return false;
        break;
      case 'script':
        if (!content.script || content.script.trim().length === 0) return false;
        break;
      case 'guided':
        if (!content.guidedData) return false;
        const { companyName, productDescription, podcastGoal } = content.guidedData;
        if (!companyName || !productDescription || !podcastGoal) return false;
        break;
    }

    return true;
  },
}));
