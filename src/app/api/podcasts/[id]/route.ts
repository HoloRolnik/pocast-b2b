import { NextRequest, NextResponse } from 'next/server';

// Mock podcast data
const mockPodcasts: Record<string, {
  id: string;
  title: string;
  description: string;
  duration: number;
  audioUrl: string;
  createdAt: string;
  status: string;
  language: string;
  style: string;
  voiceMode: string;
  transcript?: string;
}> = {
  '1': {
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
    transcript: 'Welcome to the Q4 Sales Enablement Update...',
  },
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const podcast = mockPodcasts[id];

  if (!podcast) {
    return NextResponse.json(
      { error: 'Podcast not found' },
      { status: 404 }
    );
  }

  return NextResponse.json(podcast);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const podcast = mockPodcasts[id];

  if (!podcast) {
    return NextResponse.json(
      { error: 'Podcast not found' },
      { status: 404 }
    );
  }

  // In production, this would:
  // 1. Delete the audio file from S3
  // 2. Delete the database record
  // 3. Clean up any related resources

  return NextResponse.json({
    success: true,
    message: 'Podcast deleted successfully',
  });
}
