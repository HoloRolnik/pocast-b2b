'use client';

import { useState, useRef } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui';

const samples = [
  {
    id: 'corporate',
    title: 'Corporate Briefing',
    description: 'Professional executive communication style',
    duration: '2:30',
    style: 'Professional',
    voice: 'James',
    color: 'bg-blue-500',
  },
  {
    id: 'casual',
    title: 'Casual Discussion',
    description: 'Friendly two-host conversation format',
    duration: '3:15',
    style: 'Conversational',
    voice: 'Sarah & Marcus',
    color: 'bg-purple-500',
  },
  {
    id: 'tutorial',
    title: 'Product Tutorial',
    description: 'Educational step-by-step guidance',
    duration: '4:00',
    style: 'Educational',
    voice: 'Emma',
    color: 'bg-green-500',
  },
  {
    id: 'launch',
    title: 'Product Launch',
    description: 'Exciting marketing announcement',
    duration: '2:45',
    style: 'Marketing',
    voice: 'Carlos',
    color: 'bg-orange-500',
  },
];

export default function SamplePodcasts() {
  const [playing, setPlaying] = useState<string | null>(null);

  const togglePlay = (id: string) => {
    if (playing === id) {
      setPlaying(null);
    } else {
      setPlaying(id);
      // Simulate stopping after duration
      setTimeout(() => setPlaying(null), 3000);
    }
  };

  return (
    <section className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Hear the{' '}
            <span className="gradient-text">Difference</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-text-muted">
            Listen to sample podcasts created with PodcastAI Pro. Each sample
            demonstrates different styles and voices.
          </p>
        </div>

        {/* Sample Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {samples.map((sample) => (
            <Card
              key={sample.id}
              variant="bordered"
              className="group hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                {/* Play Button */}
                <button
                  onClick={() => togglePlay(sample.id)}
                  className={cn(
                    'w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200',
                    playing === sample.id
                      ? 'bg-primary text-white animate-pulse-glow'
                      : `${sample.color}/10 text-text-muted hover:text-white hover:${sample.color}`
                  )}
                >
                  {playing === sample.id ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6 ml-0.5" />
                  )}
                </button>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-text mb-1">
                    {sample.title}
                  </h3>
                  <p className="text-sm text-text-muted mb-3">
                    {sample.description}
                  </p>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="px-2 py-1 rounded-full bg-surface-light text-text-muted">
                      {sample.style}
                    </span>
                    <span className="px-2 py-1 rounded-full bg-surface-light text-text-muted">
                      {sample.voice}
                    </span>
                    <span className="text-text-muted">{sample.duration}</span>
                  </div>

                  {/* Waveform (Decorative) */}
                  <div className="mt-4 flex items-center gap-0.5 h-8 overflow-hidden">
                    {Array.from({ length: 50 }).map((_, i) => (
                      <div
                        key={i}
                        className={cn(
                          'w-1 rounded-full transition-all duration-200',
                          playing === sample.id
                            ? 'bg-primary animate-pulse'
                            : 'bg-surface-light'
                        )}
                        style={{
                          height: `${Math.random() * 60 + 20}%`,
                          animationDelay: `${i * 50}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-text-muted">
            Want to hear more?{' '}
            <a href="/generate" className="text-primary hover:underline">
              Create your own sample for free
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
