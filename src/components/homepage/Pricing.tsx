'use client';

import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button, Toggle, Card, Badge } from '@/components/ui';

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for individuals and small teams',
    price: { monthly: 99, yearly: 79 },
    minutes: 60,
    voices: 5,
    languages: 3,
    features: [
      'Basic podcast styles',
      'Solo podcasts only',
      'Standard processing',
      'Email support',
      'Basic analytics',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Best for growing businesses',
    price: { monthly: 299, yearly: 249 },
    minutes: 300,
    voices: 15,
    languages: 10,
    features: [
      'All podcast styles',
      'Solo & Duet podcasts',
      'Priority processing',
      'Priority support',
      'Advanced analytics',
      'Custom branding',
      'API access (limited)',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large organizations',
    price: { monthly: 799, yearly: 699 },
    minutes: 'Unlimited',
    voices: 'All',
    languages: 'All',
    features: [
      'Everything in Professional',
      'Unlimited podcast minutes',
      'Custom voice cloning',
      'White-label solution',
      'Full API access',
      'SSO & advanced security',
      'Dedicated success manager',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Simple, Transparent{' '}
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-text-muted mb-8">
            Choose the plan that fits your needs. All plans include a 14-day free
            trial with no credit card required.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-1 bg-surface-light rounded-lg">
            <button
              onClick={() => setBilling('monthly')}
              className={cn(
                'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                billing === 'monthly'
                  ? 'bg-primary text-white'
                  : 'text-text-muted hover:text-text'
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={cn(
                'px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2',
                billing === 'yearly'
                  ? 'bg-primary text-white'
                  : 'text-text-muted hover:text-text'
              )}
            >
              Yearly
              <Badge variant="success" size="sm">
                Save 20%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              variant={plan.popular ? 'default' : 'bordered'}
              className={cn(
                'relative overflow-hidden',
                plan.popular && 'border-2 border-primary shadow-xl shadow-primary/20'
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0">
                  <div className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-2">
                <h3 className="text-xl font-bold text-text">{plan.name}</h3>
                <p className="text-sm text-text-muted mt-1">{plan.description}</p>

                {/* Price */}
                <div className="mt-6 mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-text">
                      ${plan.price[billing]}
                    </span>
                    <span className="text-text-muted">/month</span>
                  </div>
                  {billing === 'yearly' && (
                    <p className="text-sm text-success mt-1">
                      Billed annually (${plan.price.yearly * 12}/year)
                    </p>
                  )}
                </div>

                {/* Limits */}
                <div className="space-y-2 mb-6 pb-6 border-b border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Minutes/month</span>
                    <span className="text-text font-medium">
                      {typeof plan.minutes === 'number'
                        ? `${plan.minutes} min`
                        : plan.minutes}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">AI Voices</span>
                    <span className="text-text font-medium">{plan.voices}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Languages</span>
                    <span className="text-text font-medium">{plan.languages}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-text-muted">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link href={plan.id === 'enterprise' ? '/contact' : '/generate'}>
                  <Button
                    className="w-full"
                    variant={plan.popular ? 'primary' : 'outline'}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {/* Enterprise Note */}
        <div className="text-center mt-12">
          <p className="text-text-muted">
            Need a custom plan?{' '}
            <a href="/contact" className="text-primary hover:underline">
              Contact our sales team
            </a>{' '}
            for a tailored solution.
          </p>
        </div>
      </div>
    </section>
  );
}
