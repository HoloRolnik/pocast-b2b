'use client';

import {
  Globe2,
  Mic2,
  Zap,
  Palette,
  BarChart3,
  Code2,
  Shield,
  Headphones,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui';

const features = [
  {
    icon: Globe2,
    title: 'Multi-Language Support',
    description:
      'Create podcasts in 10+ languages including English, Spanish, German, French, Japanese, and more. Reach global audiences effortlessly.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
  },
  {
    icon: Mic2,
    title: 'Natural AI Voices',
    description:
      '20+ premium AI voices with natural intonation and emotion. Choose from various accents, ages, and speaking styles.',
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description:
      'Generate professional podcasts in minutes, not hours. Upload your content and get broadcast-ready audio instantly.',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
  },
  {
    icon: Palette,
    title: 'Customizable Styles',
    description:
      'Choose from professional, conversational, educational, and more. Add custom instructions for the perfect tone.',
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
  },
  {
    icon: Headphones,
    title: 'Solo & Duet Modes',
    description:
      'Create single-narrator podcasts or dynamic two-host conversations. Perfect for interviews, discussions, and debates.',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Insights',
    description:
      'Track podcast performance with detailed analytics. Understand your audience and optimize content strategy.',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
  },
  {
    icon: Code2,
    title: 'API Access',
    description:
      'Integrate podcast generation into your workflows with our robust API. Perfect for automation and custom solutions.',
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-500/10',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description:
      'SOC 2 compliant with SSO, encryption, and access controls. Your content is secure and private.',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/50 to-background" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Everything You Need to Create{' '}
            <span className="gradient-text">Amazing Podcasts</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-text-muted">
            Powerful features designed for businesses that want professional audio
            content without the complexity.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.title}
              variant="bordered"
              className="group hover:border-primary/50 transition-all duration-300"
            >
              <div
                className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center mb-4',
                  feature.bgColor
                )}
              >
                <feature.icon className={cn('w-6 h-6', feature.color)} />
              </div>
              <h3 className="text-lg font-semibold text-text mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-text-muted">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
