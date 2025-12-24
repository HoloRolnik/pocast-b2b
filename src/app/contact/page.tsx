'use client';

import { useState } from 'react';
import { Header, Footer } from '@/components/layout';
import { Button, Input, Textarea, Card } from '@/components/ui';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  MessageSquare,
  Building,
  User,
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
              Get in{' '}
              <span className="gradient-text">Touch</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-text-muted">
              Have questions about PodcastAI Pro? We&apos;d love to hear from you.
              Our team is here to help with sales inquiries, support, or partnerships.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card variant="bordered" padding="md">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text mb-1">Email Us</h3>
                    <p className="text-sm text-text-muted mb-2">
                      For general inquiries and support
                    </p>
                    <a
                      href="mailto:hello@podcastaipro.com"
                      className="text-primary hover:underline"
                    >
                      hello@podcastaipro.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card variant="bordered" padding="md">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text mb-1">Call Us</h3>
                    <p className="text-sm text-text-muted mb-2">
                      Mon-Fri from 9am to 6pm EST
                    </p>
                    <a
                      href="tel:+1-555-123-4567"
                      className="text-primary hover:underline"
                    >
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>
              </Card>

              <Card variant="bordered" padding="md">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text mb-1">Visit Us</h3>
                    <p className="text-sm text-text-muted mb-2">
                      Our headquarters
                    </p>
                    <p className="text-text-muted text-sm">
                      123 AI Boulevard<br />
                      San Francisco, CA 94102
                    </p>
                  </div>
                </div>
              </Card>

              {/* FAQ Link */}
              <div className="p-6 bg-surface-light rounded-xl">
                <h3 className="font-semibold text-text mb-2">
                  Looking for quick answers?
                </h3>
                <p className="text-sm text-text-muted mb-4">
                  Check out our FAQ section for common questions about pricing,
                  features, and getting started.
                </p>
                <a
                  href="/#faq"
                  className="text-primary hover:underline text-sm font-medium"
                >
                  Browse FAQ
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card variant="glass" padding="lg">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-success" />
                    </div>
                    <h2 className="text-2xl font-bold text-text mb-4">
                      Message Sent!
                    </h2>
                    <p className="text-text-muted mb-8 max-w-md mx-auto">
                      Thank you for reaching out. Our team will get back to you
                      within 24 business hours.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-text mb-6">
                      Send us a message
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <Input
                          label="Your Name"
                          name="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          leftIcon={<User className="w-4 h-4" />}
                          required
                        />
                        <Input
                          label="Email Address"
                          name="email"
                          type="email"
                          placeholder="john@company.com"
                          value={formData.email}
                          onChange={handleChange}
                          leftIcon={<Mail className="w-4 h-4" />}
                          required
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <Input
                          label="Company"
                          name="company"
                          placeholder="Acme Inc."
                          value={formData.company}
                          onChange={handleChange}
                          leftIcon={<Building className="w-4 h-4" />}
                        />
                        <div>
                          <label className="block text-sm font-medium text-text mb-2">
                            Subject
                          </label>
                          <select
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="w-full bg-surface-light border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                            required
                          >
                            <option value="">Select a topic...</option>
                            <option value="sales">Sales Inquiry</option>
                            <option value="support">Technical Support</option>
                            <option value="enterprise">Enterprise Plans</option>
                            <option value="partnership">Partnership</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      <Textarea
                        label="Message"
                        name="message"
                        placeholder="Tell us how we can help..."
                        value={formData.message}
                        onChange={handleChange}
                        className="min-h-[150px]"
                        required
                      />

                      <div className="flex items-center justify-between">
                        <p className="text-xs text-text-muted">
                          We&apos;ll respond within 24 business hours.
                        </p>
                        <Button
                          type="submit"
                          isLoading={isSubmitting}
                          rightIcon={!isSubmitting && <Send className="w-4 h-4" />}
                        >
                          Send Message
                        </Button>
                      </div>
                    </form>
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
