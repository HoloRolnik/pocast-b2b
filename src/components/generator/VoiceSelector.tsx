'use client';

import { useState } from 'react';
import { Mic, Play, Pause, Users, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { voices, getVoicesByLanguage, getVoiceById } from '@/constants/voices';
import { Voice, VoiceMode, ConversationType } from '@/types';
import { Toggle, Select } from '@/components/ui';

interface VoiceSelectorProps {
  language: string;
  voiceMode: VoiceMode;
  hostA: string;
  hostB?: string;
  conversationType?: ConversationType;
  onVoiceModeChange: (mode: VoiceMode) => void;
  onHostAChange: (voiceId: string) => void;
  onHostBChange: (voiceId: string) => void;
  onConversationTypeChange: (type: ConversationType) => void;
  className?: string;
}

export default function VoiceSelector({
  language,
  voiceMode,
  hostA,
  hostB,
  conversationType,
  onVoiceModeChange,
  onHostAChange,
  onHostBChange,
  onConversationTypeChange,
  className,
}: VoiceSelectorProps) {
  const availableVoices = getVoicesByLanguage(language);
  const [playingVoice, setPlayingVoice] = useState<string | null>(null);

  const hostAVoice = getVoiceById(hostA);
  const hostBVoice = hostB ? getVoiceById(hostB) : null;

  const handlePlayPreview = (voiceId: string) => {
    if (playingVoice === voiceId) {
      setPlayingVoice(null);
      // In real app, stop audio
    } else {
      setPlayingVoice(voiceId);
      // In real app, play audio preview
      setTimeout(() => setPlayingVoice(null), 3000);
    }
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Voice Mode Toggle */}
      <div>
        <label className="block text-sm font-medium text-text mb-3">
          <Mic className="inline w-4 h-4 mr-2" />
          Podcast Format
        </label>
        <Toggle
          options={[
            { value: 'solo', label: 'Solo', icon: <User className="w-4 h-4" /> },
            { value: 'duet', label: 'Duet', icon: <Users className="w-4 h-4" /> },
          ]}
          value={voiceMode}
          onChange={(v) => onVoiceModeChange(v as VoiceMode)}
        />
        <p className="text-xs text-text-muted mt-2">
          {voiceMode === 'solo'
            ? 'Single narrator for focused content delivery'
            : 'Two hosts for dynamic conversation-style podcasts'}
        </p>
      </div>

      {/* Host A Selection */}
      <div>
        <label className="block text-sm font-medium text-text mb-3">
          {voiceMode === 'solo' ? 'Voice' : 'Host A (Primary)'}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {availableVoices.slice(0, 8).map((voice) => (
            <VoiceCard
              key={voice.id}
              voice={voice}
              isSelected={voice.id === hostA}
              isPlaying={playingVoice === voice.id}
              onSelect={() => onHostAChange(voice.id)}
              onPlayPreview={() => handlePlayPreview(voice.id)}
            />
          ))}
        </div>
      </div>

      {/* Host B Selection (Duet Mode) */}
      {voiceMode === 'duet' && (
        <>
          <div>
            <label className="block text-sm font-medium text-text mb-3">
              Host B (Secondary)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {availableVoices
                .filter((v) => v.id !== hostA)
                .slice(0, 8)
                .map((voice) => (
                  <VoiceCard
                    key={voice.id}
                    voice={voice}
                    isSelected={voice.id === hostB}
                    isPlaying={playingVoice === voice.id}
                    onSelect={() => onHostBChange(voice.id)}
                    onPlayPreview={() => handlePlayPreview(voice.id)}
                  />
                ))}
            </div>
          </div>

          {/* Conversation Type */}
          <div>
            <Select
              label="Conversation Style"
              value={conversationType || 'discussion'}
              onChange={(e) =>
                onConversationTypeChange(e.target.value as ConversationType)
              }
              options={[
                { value: 'discussion', label: 'Discussion - Collaborative exploration' },
                { value: 'interview', label: 'Interview - Q&A format' },
                { value: 'debate', label: 'Debate - Contrasting viewpoints' },
              ]}
            />
          </div>
        </>
      )}

      {/* Selected Voice Preview */}
      <div className="p-4 bg-surface-light rounded-lg">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
            <Mic className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-text-muted">Selected:</p>
            <p className="text-text font-medium">
              {hostAVoice?.name}
              {hostBVoice && ` & ${hostBVoice.name}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function VoiceCard({
  voice,
  isSelected,
  isPlaying,
  onSelect,
  onPlayPreview,
}: {
  voice: Voice;
  isSelected: boolean;
  isPlaying: boolean;
  onSelect: () => void;
  onPlayPreview: () => void;
}) {
  return (
    <div
      onClick={onSelect}
      className={cn(
        'relative p-3 rounded-xl border-2 cursor-pointer transition-all duration-200',
        isSelected
          ? 'border-primary bg-primary/10'
          : 'border-border bg-surface hover:border-primary/50'
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          'w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-2',
          voice.gender === 'female' ? 'bg-pink-500/20' : 'bg-blue-500/20'
        )}
      >
        <span className="text-2xl">{voice.gender === 'female' ? '👩' : '👨'}</span>
      </div>

      {/* Info */}
      <div className="text-center">
        <p className={cn('font-medium text-sm', isSelected ? 'text-primary' : 'text-text')}>
          {voice.name}
        </p>
        <p className="text-xs text-text-muted truncate">{voice.accent}</p>
      </div>

      {/* Play Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPlayPreview();
        }}
        className={cn(
          'absolute top-2 right-2 p-1.5 rounded-full transition-colors',
          isPlaying ? 'bg-primary text-white' : 'bg-surface-light text-text-muted hover:text-text'
        )}
      >
        {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
      </button>

      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-primary" />
      )}
    </div>
  );
}
