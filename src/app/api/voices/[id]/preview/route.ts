import { NextRequest, NextResponse } from 'next/server';
import { getVoiceById } from '@/constants/voices';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const voice = getVoiceById(id);

  if (!voice) {
    return NextResponse.json(
      { error: 'Voice not found' },
      { status: 404 }
    );
  }

  // In production, this would return the actual audio preview URL
  // from S3 or ElevenLabs

  return NextResponse.json({
    voiceId: id,
    name: voice.name,
    previewUrl: voice.previewUrl,
    // In production, this might be a signed URL with expiration
    expiresAt: new Date(Date.now() + 3600000).toISOString(), // 1 hour
  });
}
