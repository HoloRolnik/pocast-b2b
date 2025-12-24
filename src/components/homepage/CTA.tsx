'use client';

import { useState } from 'react';
import { ArrowRight, Mail, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Button, Input } from '@/components/ui';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // In real app, submit to API
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-secondary/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Content */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-6">
          Ready to Transform Your Content?
        </h2>
        <p className="text-lg sm:text-xl text-text-muted mb-10 max-w-2xl mx-auto">
          Join thousands of businesses using PodcastAI Pro to create compelling
          audio content. Start your free trial today.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link href="/generate">
            <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Start Creating Free
            </Button>
          </Link>
          <Link href="/pricing">
            <Button variant="outline" size="lg">
              View Pricing
            </Button>
          </Link>
        </div>

        {/* Newsletter Signup */}
        <div className="max-w-md mx-auto">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <div className="flex-1">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leftIcon={<Mail className="w-4 h-4" />}
                  required
                />
              </div>
              <Button type="submit">Subscribe</Button>
            </form>
          ) : (
            <div className="flex items-center justify-center gap-3 p-4 bg-success/10 rounded-lg border border-success/20">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-success font-medium">
                Thanks! Check your email to confirm.
              </span>
            </div>
          )}
          <p className="text-xs text-text-muted mt-3">
            Get updates on new features and tips. No spam, ever.
          </p>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-8 border-t border-border/50">
          <p className="text-sm text-text-muted mb-4">Trusted by innovative teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
            {['Company A', 'Company B', 'Company C', 'Company D', 'Company E'].map(
              (company) => (
                <div
                  key={company}
                  className="text-text-muted font-semibold text-lg"
                >
                  {company}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
