import { NextRequest, NextResponse } from 'next/server';

// Mock podcast data
const mockPodcasts = [
  {
    id: '1',
    title: 'Q4 Sales Enablement Update',
    description: 'Quarterly update on sales strategies and new product features',
    duration: 750,
    audioUrl: '/audio/podcast-1.mp3',
    createdAt: '2024-12-20T10:00:00Z',
    status: 'completed',
    language: 'en-US',
    style: 'corporate-briefing',
    voiceMode: 'solo',
  },
  {
    id: '2',
    title: 'Product Launch Announcement',
    description: 'Exciting new features coming to our platform',
    duration: 525,
    audioUrl: '/audio/podcast-2.mp3',
    createdAt: '2024-12-18T14:30:00Z',
    status: 'completed',
    language: 'en-US',
    style: 'product-launch',
    voiceMode: 'solo',
  },
  {
    id: '3',
    title: 'Customer Success Story: Acme Corp',
    description: 'How Acme Corp increased productivity by 50%',
    duration: 920,
    audioUrl: '/audio/podcast-3.mp3',
    createdAt: '2024-12-15T09:00:00Z',
    status: 'completed',
    language: 'en-US',
    style: 'customer-success',
    voiceMode: 'duet',
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const limit = parseInt(searchParams.get('limit') || '10');
  const offset = parseInt(searchParams.get('offset') || '0');
  const status = searchParams.get('status');

  let podcasts = [...mockPodcasts];

  // Filter by status if provided
  if (status) {
    podcasts = podcasts.filter((p) => p.status === status);
  }

  // Apply pagination
  const paginatedPodcasts = podcasts.slice(offset, offset + limit);

  return NextResponse.json({
    podcasts: paginatedPodcasts,
    total: podcasts.length,
    limit,
    offset,
  });
}
