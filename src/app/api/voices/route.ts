import { NextRequest, NextResponse } from 'next/server';
import { voices, filterVoices } from '@/constants/voices';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const language = searchParams.get('language') || undefined;
  const gender = searchParams.get('gender') as 'male' | 'female' | undefined;
  const age = searchParams.get('age') as 'young-adult' | 'adult' | 'mature' | undefined;

  // Filter voices based on query params
  const filteredVoices = filterVoices({
    language,
    gender,
    age,
  });

  return NextResponse.json({
    voices: filteredVoices,
    total: filteredVoices.length,
  });
}
