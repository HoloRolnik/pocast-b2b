'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Mic2,
  Clock,
  Play,
  MoreVertical,
  Download,
  Trash2,
  Share2,
  Search,
  Filter,
} from 'lucide-react';
import { Header, Footer } from '@/components/layout';
import { Button, Card, Input, Badge } from '@/components/ui';
import { cn } from '@/lib/utils';

// Mock data for demonstration
const mockPodcasts = [
  {
    id: '1',
    title: 'Q4 Sales Enablement Update',
    description: 'Quarterly update on sales strategies and new product features',
    duration: '12:30',
    createdAt: '2024-12-20',
    status: 'completed' as const,
    style: 'Professional',
    language: 'English',
  },
  {
    id: '2',
    title: 'Product Launch Announcement',
    description: 'Exciting new features coming to our platform',
    duration: '8:45',
    createdAt: '2024-12-18',
    status: 'completed' as const,
    style: 'Marketing',
    language: 'English',
  },
  {
    id: '3',
    title: 'Customer Success Story: Acme Corp',
    description: 'How Acme Corp increased productivity by 50%',
    duration: '15:20',
    createdAt: '2024-12-15',
    status: 'completed' as const,
    style: 'Conversational',
    language: 'English',
  },
  {
    id: '4',
    title: 'Onboarding Tutorial Series - Part 1',
    description: 'Getting started guide for new team members',
    duration: '0:00',
    createdAt: '2024-12-24',
    status: 'processing' as const,
    style: 'Educational',
    language: 'English',
  },
];

const stats = [
  { label: 'Total Podcasts', value: '24' },
  { label: 'Minutes Used', value: '186 / 300' },
  { label: 'This Month', value: '8' },
  { label: 'Total Plays', value: '1,247' },
];

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const filteredPodcasts = mockPodcasts.filter(
    (podcast) =>
      podcast.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      podcast.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-text">
                Dashboard
              </h1>
              <p className="text-text-muted mt-1">
                Manage your podcasts and track performance
              </p>
            </div>
            <Link href="/generate">
              <Button leftIcon={<Plus className="w-4 h-4" />}>
                Create Podcast
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <Card key={stat.label} variant="bordered" padding="md">
                <p className="text-sm text-text-muted mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-text">{stat.value}</p>
              </Card>
            ))}
          </div>

          {/* Usage Bar */}
          <Card variant="bordered" padding="md" className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-text">
                Monthly Usage
              </span>
              <span className="text-sm text-text-muted">186 / 300 minutes</span>
            </div>
            <div className="h-2 bg-surface-light rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: '62%' }}
              />
            </div>
            <p className="text-xs text-text-muted mt-2">
              114 minutes remaining this month.{' '}
              <a href="/pricing" className="text-primary hover:underline">
                Upgrade for more
              </a>
            </p>
          </Card>

          {/* Podcasts Section */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
              <h2 className="text-xl font-semibold text-text">Your Podcasts</h2>
              <div className="flex-1 flex items-center gap-3">
                <div className="flex-1 max-w-md">
                  <Input
                    placeholder="Search podcasts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    leftIcon={<Search className="w-4 h-4" />}
                  />
                </div>
                <Button variant="outline" size="sm" leftIcon={<Filter className="w-4 h-4" />}>
                  Filter
                </Button>
              </div>
            </div>

            {/* Podcast List */}
            <div className="space-y-4">
              {filteredPodcasts.length > 0 ? (
                filteredPodcasts.map((podcast) => (
                  <Card
                    key={podcast.id}
                    variant="bordered"
                    className="hover:border-primary/50 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      {/* Play Button */}
                      <button
                        className={cn(
                          'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0',
                          podcast.status === 'completed'
                            ? 'bg-primary/10 text-primary hover:bg-primary/20'
                            : 'bg-surface-light text-text-muted'
                        )}
                        disabled={podcast.status !== 'completed'}
                      >
                        {podcast.status === 'processing' ? (
                          <div className="w-5 h-5 border-2 border-text-muted border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Play className="w-5 h-5 ml-0.5" />
                        )}
                      </button>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold text-text truncate">
                              {podcast.title}
                            </h3>
                            <p className="text-sm text-text-muted truncate mt-0.5">
                              {podcast.description}
                            </p>
                          </div>

                          {/* Actions Menu */}
                          <div className="relative">
                            <button
                              onClick={() =>
                                setActiveMenu(
                                  activeMenu === podcast.id ? null : podcast.id
                                )
                              }
                              className="p-1.5 rounded-lg text-text-muted hover:text-text hover:bg-surface-light transition-colors"
                            >
                              <MoreVertical className="w-5 h-5" />
                            </button>

                            {activeMenu === podcast.id && (
                              <>
                                <div
                                  className="fixed inset-0 z-10"
                                  onClick={() => setActiveMenu(null)}
                                />
                                <div className="absolute right-0 top-full mt-1 w-48 bg-surface border border-border rounded-lg shadow-xl z-20 py-1">
                                  <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-text hover:bg-surface-light">
                                    <Download className="w-4 h-4" />
                                    Download
                                  </button>
                                  <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-text hover:bg-surface-light">
                                    <Share2 className="w-4 h-4" />
                                    Share
                                  </button>
                                  <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-error hover:bg-error/10">
                                    <Trash2 className="w-4 h-4" />
                                    Delete
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-3 mt-3">
                          <Badge
                            variant={
                              podcast.status === 'completed' ? 'success' : 'warning'
                            }
                            size="sm"
                          >
                            {podcast.status === 'completed'
                              ? 'Completed'
                              : 'Processing'}
                          </Badge>
                          <span className="text-xs text-text-muted flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {podcast.duration}
                          </span>
                          <span className="text-xs text-text-muted">
                            {podcast.style}
                          </span>
                          <span className="text-xs text-text-muted">
                            {podcast.createdAt}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <Mic2 className="w-12 h-12 text-text-muted mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-text mb-2">
                    No podcasts found
                  </h3>
                  <p className="text-text-muted mb-6">
                    {searchQuery
                      ? 'Try adjusting your search query'
                      : 'Create your first podcast to get started'}
                  </p>
                  {!searchQuery && (
                    <Link href="/generate">
                      <Button leftIcon={<Plus className="w-4 h-4" />}>
                        Create Podcast
                      </Button>
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
