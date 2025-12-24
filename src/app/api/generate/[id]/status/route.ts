import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // In production, this would check the actual job status
  // from a database or job queue

  // Mock response - simulate different stages
  const mockStatuses = ['processing', 'completed', 'completed'];
  const randomStatus = mockStatuses[Math.floor(Math.random() * mockStatuses.length)];

  if (randomStatus === 'completed') {
    return NextResponse.json({
      id,
      status: 'completed',
      audioUrl: `/api/podcasts/${id}/audio`,
      duration: 600, // 10 minutes
      createdAt: new Date().toISOString(),
    });
  }

  return NextResponse.json({
    id,
    status: 'processing',
    progress: Math.floor(Math.random() * 80) + 10,
    message: 'Generating podcast audio...',
  });
}
