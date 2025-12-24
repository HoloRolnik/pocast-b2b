'use client';

import { ArrowRight, Play, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { cn } from '@/lib/utils';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-primary font-medium">
            AI-Powered Podcast Generation
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text mb-6 leading-tight">
          Transform Your Content Into{' '}
          <span className="gradient-text">Compelling Podcasts</span>
        </h1>

        {/* Subheading */}
        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-text-muted mb-10">
          Create professional, AI-powered podcasts from your business documents,
          websites, and custom content in minutes. Perfect for marketing, sales
          enablement, and internal communications.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/generate">
            <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Start Creating Free
            </Button>
          </Link>
          <Button
            variant="outline"
            size="lg"
            leftIcon={<Play className="w-5 h-5" />}
          >
            Watch Demo
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: '10x', label: 'Faster Production' },
            { value: '90%', label: 'Cost Reduction' },
            { value: '20+', label: 'AI Voices' },
            { value: '10+', label: 'Languages' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-muted">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Floating Elements Animation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Sound waves */}
          <div className="absolute left-10 top-1/3 opacity-20">
            <svg width="60" height="40" viewBox="0 0 60 40" className="text-primary">
              <rect x="0" y="15" width="4" height="10" fill="currentColor" className="animate-pulse" />
              <rect x="8" y="10" width="4" height="20" fill="currentColor" className="animate-pulse delay-100" />
              <rect x="16" y="5" width="4" height="30" fill="currentColor" className="animate-pulse delay-200" />
              <rect x="24" y="8" width="4" height="24" fill="currentColor" className="animate-pulse delay-300" />
              <rect x="32" y="12" width="4" height="16" fill="currentColor" className="animate-pulse delay-400" />
            </svg>
          </div>
          <div className="absolute right-10 bottom-1/3 opacity-20">
            <svg width="60" height="40" viewBox="0 0 60 40" className="text-secondary">
              <rect x="0" y="12" width="4" height="16" fill="currentColor" className="animate-pulse delay-200" />
              <rect x="8" y="8" width="4" height="24" fill="currentColor" className="animate-pulse delay-100" />
              <rect x="16" y="5" width="4" height="30" fill="currentColor" className="animate-pulse" />
              <rect x="24" y="10" width="4" height="20" fill="currentColor" className="animate-pulse delay-300" />
              <rect x="32" y="15" width="4" height="10" fill="currentColor" className="animate-pulse delay-400" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
