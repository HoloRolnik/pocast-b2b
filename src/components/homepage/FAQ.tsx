'use client';

import { Accordion } from '@/components/ui';
import { FAQItem } from '@/types';

const faqs: FAQItem[] = [
  {
    question: 'How does PodcastAI Pro work?',
    answer:
      'PodcastAI Pro uses advanced AI technology to transform your content into professional podcasts. Simply upload your documents, paste a URL, or write your content, select your preferred style and voice, and our AI generates a broadcast-ready podcast in minutes. The process includes AI script generation (powered by Claude) and voice synthesis (using ElevenLabs technology).',
  },
  {
    question: 'What types of content can I turn into podcasts?',
    answer:
      'You can create podcasts from various content sources: PDF documents, Word files, PowerPoint presentations, text files, Markdown documents, website URLs, or write your own script directly. Our AI analyzes and transforms any content into engaging audio narratives.',
  },
  {
    question: 'How natural do the AI voices sound?',
    answer:
      'Our AI voices are powered by cutting-edge text-to-speech technology that produces remarkably natural-sounding audio. The voices include natural intonation, appropriate pacing, and emotional nuance. Many listeners cannot distinguish our AI voices from human narrators.',
  },
  {
    question: 'Can I create podcasts in different languages?',
    answer:
      'Yes! PodcastAI Pro supports 10+ languages including English (US & UK), Spanish, German, French, Italian, Portuguese, Dutch, Japanese, Mandarin, and Korean. Each language has multiple native-sounding voice options.',
  },
  {
    question: 'What is the difference between Solo and Duet podcasts?',
    answer:
      'Solo podcasts feature a single narrator and are perfect for tutorials, briefings, and announcements. Duet podcasts feature two AI hosts in conversation, ideal for interviews, discussions, and debates. In Duet mode, our AI automatically generates natural dialogue between the two hosts.',
  },
  {
    question: 'How long can my podcasts be?',
    answer:
      'Depending on your plan, you can create podcasts ranging from 1-minute micro-episodes to 45-minute extended content. The Starter plan includes 60 minutes per month, Professional includes 300 minutes, and Enterprise offers unlimited podcast generation.',
  },
  {
    question: 'Can I customize the podcast style and tone?',
    answer:
      'Absolutely! Choose from pre-built style templates (Professional, Educational, Conversational, Marketing, News, Internal) and add custom instructions to fine-tune the tone, pacing, and emphasis. You can specify everything from formal corporate to casual friendly.',
  },
  {
    question: 'What audio format do I receive?',
    answer:
      'All podcasts are delivered in high-quality MP3 format (128kbps), suitable for all major podcast platforms, websites, and applications. Enterprise users can request additional formats like WAV or FLAC.',
  },
  {
    question: 'Is there an API for automation?',
    answer:
      'Yes! Professional and Enterprise plans include API access for programmatic podcast generation. This enables integration with your existing workflows, CMS, or custom applications. Full API documentation is available.',
  },
  {
    question: 'How is my content secured?',
    answer:
      'We take security seriously. All data is encrypted in transit and at rest. We are SOC 2 compliant, and Enterprise plans include additional features like SSO, role-based access control, and dedicated environments. Your content is never used to train our AI models.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-text-muted">
            Everything you need to know about PodcastAI Pro
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion
          items={faqs.map((faq, index) => ({
            value: `faq-${index}`,
            trigger: <span className="text-left">{faq.question}</span>,
            content: <p className="leading-relaxed">{faq.answer}</p>,
          }))}
        />

        {/* More Questions */}
        <div className="text-center mt-12 p-6 bg-surface rounded-xl border border-border">
          <p className="text-text-muted mb-4">
            Still have questions? We&apos;re here to help.
          </p>
          <a
            href="/contact"
            className="text-primary hover:underline font-medium"
          >
            Contact our support team
          </a>
        </div>
      </div>
    </section>
  );
}
