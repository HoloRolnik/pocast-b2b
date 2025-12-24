'use client';

import { useState } from 'react';
import {
  TrendingUp,
  Megaphone,
  Users,
  GraduationCap,
  HeartHandshake,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, Button } from '@/components/ui';

const useCases = [
  {
    id: 'sales',
    icon: TrendingUp,
    title: 'Sales Enablement',
    description:
      'Empower your sales team with audio content that converts. Create compelling product demos, case study narratives, and training materials.',
    examples: [
      'Product demo walkthroughs',
      'Customer success stories',
      'Competitive battle cards',
      'Sales training modules',
    ],
    color: 'text-blue-500',
    bgColor: 'bg-blue-500',
  },
  {
    id: 'marketing',
    icon: Megaphone,
    title: 'Marketing & Brand',
    description:
      'Build thought leadership and brand awareness with professional podcast content. Perfect for product launches and brand storytelling.',
    examples: [
      'Thought leadership series',
      'Product launch announcements',
      'Industry insights',
      'Brand story podcasts',
    ],
    color: 'text-purple-500',
    bgColor: 'bg-purple-500',
  },
  {
    id: 'hr',
    icon: Users,
    title: 'HR & Internal Comms',
    description:
      'Keep employees informed and engaged with audio communications. Ideal for onboarding, policy updates, and company news.',
    examples: [
      'Employee onboarding',
      'Company announcements',
      'Policy briefings',
      'Culture & values content',
    ],
    color: 'text-green-500',
    bgColor: 'bg-green-500',
  },
  {
    id: 'training',
    icon: GraduationCap,
    title: 'Training & Education',
    description:
      'Create engaging educational content for employees, customers, or partners. Turn documentation into digestible audio lessons.',
    examples: [
      'Product tutorials',
      'Compliance training',
      'Best practices guides',
      'Technical documentation',
    ],
    color: 'text-orange-500',
    bgColor: 'bg-orange-500',
  },
  {
    id: 'customer',
    icon: HeartHandshake,
    title: 'Customer Success',
    description:
      'Enhance customer experience with audio content that helps users succeed. Perfect for onboarding and support content.',
    examples: [
      'Customer onboarding',
      'Feature tutorials',
      'FAQ audio guides',
      'Success story highlights',
    ],
    color: 'text-pink-500',
    bgColor: 'bg-pink-500',
  },
];

export default function UseCases() {
  const [activeCase, setActiveCase] = useState(useCases[0]);

  return (
    <section id="use-cases" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Built for Every{' '}
            <span className="gradient-text">Business Need</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-text-muted">
            From sales enablement to internal communications, PodcastAI Pro adapts
            to your unique requirements.
          </p>
        </div>

        {/* Use Cases Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {useCases.map((useCase) => (
            <button
              key={useCase.id}
              onClick={() => setActiveCase(useCase)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-200',
                activeCase.id === useCase.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/30'
                  : 'bg-surface-light text-text-muted hover:text-text hover:bg-surface'
              )}
            >
              <useCase.icon className="w-4 h-4" />
              {useCase.title}
            </button>
          ))}
        </div>

        {/* Active Use Case Detail */}
        <Card variant="glass" padding="lg" className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: Description */}
            <div>
              <div
                className={cn(
                  'w-14 h-14 rounded-xl flex items-center justify-center mb-4',
                  `${activeCase.bgColor}/10`
                )}
              >
                <activeCase.icon className={cn('w-7 h-7', activeCase.color)} />
              </div>
              <h3 className="text-2xl font-bold text-text mb-4">
                {activeCase.title}
              </h3>
              <p className="text-text-muted mb-6">{activeCase.description}</p>
              <Button rightIcon={<ChevronRight className="w-4 h-4" />}>
                See Examples
              </Button>
            </div>

            {/* Right: Examples */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">
                Perfect For
              </p>
              {activeCase.examples.map((example, index) => (
                <div
                  key={example}
                  className="flex items-center gap-3 p-3 bg-surface-light rounded-lg"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div
                    className={cn(
                      'w-8 h-8 rounded-lg flex items-center justify-center',
                      `${activeCase.bgColor}/10`
                    )}
                  >
                    <span className={cn('text-sm font-bold', activeCase.color)}>
                      {index + 1}
                    </span>
                  </div>
                  <span className="text-text">{example}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
