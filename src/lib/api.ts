import axios from 'axios';
import { GenerateRequest, GenerateResponse, UploadResponse, Podcast } from '@/types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Generation API
export async function generatePodcast(data: GenerateRequest): Promise<GenerateResponse> {
  const response = await api.post<GenerateResponse>('/generate', data);
  return response.data;
}

export async function getGenerationStatus(id: string): Promise<GenerateResponse> {
  const response = await api.get<GenerateResponse>(`/generate/${id}/status`);
  return response.data;
}

// Upload API
export async function uploadDocument(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post<UploadResponse>('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
}

// URL Analysis API
export async function analyzeUrl(url: string): Promise<{ title: string; content: string }> {
  const response = await api.post<{ title: string; content: string }>('/analyze-url', { url });
  return response.data;
}

// Podcasts API
export async function getPodcasts(): Promise<Podcast[]> {
  const response = await api.get<Podcast[]>('/podcasts');
  return response.data;
}

export async function getPodcast(id: string): Promise<Podcast> {
  const response = await api.get<Podcast>(`/podcasts/${id}`);
  return response.data;
}

export async function deletePodcast(id: string): Promise<void> {
  await api.delete(`/podcasts/${id}`);
}

// Voice Preview API
export async function getVoicePreview(voiceId: string): Promise<string> {
  const response = await api.get<{ url: string }>(`/voices/${voiceId}/preview`);
  return response.data.url;
}

export default api;
