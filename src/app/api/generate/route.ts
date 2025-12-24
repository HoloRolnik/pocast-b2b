import { NextRequest, NextResponse } from 'next/server';
import { generateId } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { language, style, voiceMode, voices, length, content } = body;

    if (!language || !style?.template || !voices?.hostA || !length || !content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // In production, this would:
    // 1. Queue the generation job
    // 2. Use Claude API to generate script
    // 3. Use ElevenLabs to synthesize audio
    // 4. Store the result in S3
    // 5. Update database with podcast metadata

    // For now, return a mock response
    const podcastId = generateId();

    return NextResponse.json({
      id: podcastId,
      status: 'processing',
      estimatedTime: length * 10, // Rough estimate: 10 seconds per minute of audio
      message: 'Podcast generation started',
    });
  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json(
      { error: 'Failed to start generation' },
      { status: 500 }
    );
  }
}
