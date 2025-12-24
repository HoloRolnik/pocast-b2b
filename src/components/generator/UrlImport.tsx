'use client';

import { useState } from 'react';
import { Link, Loader2, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { isValidUrl } from '@/lib/utils';
import { Input, Button } from '@/components/ui';

interface UrlImportProps {
  url: string;
  onChange: (url: string) => void;
}

type AnalyzeStatus = 'idle' | 'analyzing' | 'success' | 'error';

interface AnalyzedContent {
  title: string;
  description: string;
  wordCount: number;
}

export default function UrlImport({ url, onChange }: UrlImportProps) {
  const [status, setStatus] = useState<AnalyzeStatus>('idle');
  const [analyzedContent, setAnalyzedContent] = useState<AnalyzedContent | null>(null);
  const [error, setError] = useState<string>('');

  const isValid = url.length > 0 && isValidUrl(url);

  const handleAnalyze = async () => {
    if (!isValid) return;

    setStatus('analyzing');
    setError('');

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock response
      setAnalyzedContent({
        title: 'Extracted Content Title',
        description:
          'This is a preview of the extracted content from the URL. The actual implementation would fetch and parse the webpage content.',
        wordCount: 1250,
      });
      setStatus('success');
    } catch {
      setError('Failed to analyze URL. Please check the URL and try again.');
      setStatus('error');
    }
  };

  return (
    <div className="space-y-4">
      {/* URL Input */}
      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            placeholder="https://example.com/article"
            value={url}
            onChange={(e) => {
              onChange(e.target.value);
              setStatus('idle');
              setAnalyzedContent(null);
            }}
            leftIcon={<Link className="w-4 h-4" />}
            error={url.length > 0 && !isValid ? 'Please enter a valid URL' : undefined}
          />
        </div>
        <Button
          onClick={handleAnalyze}
          disabled={!isValid || status === 'analyzing'}
          isLoading={status === 'analyzing'}
        >
          Analyze
        </Button>
      </div>

      {/* Help Text */}
      <p className="text-sm text-text-muted">
        Enter a webpage URL and we&apos;ll extract the content for your podcast.
      </p>

      {/* Status Messages */}
      {status === 'analyzing' && (
        <div className="flex items-center gap-3 p-4 bg-surface-light rounded-lg">
          <Loader2 className="w-5 h-5 text-primary animate-spin" />
          <span className="text-sm text-text">Analyzing webpage content...</span>
        </div>
      )}

      {status === 'error' && (
        <div className="flex items-center gap-3 p-4 bg-error/10 rounded-lg border border-error/20">
          <AlertCircle className="w-5 h-5 text-error flex-shrink-0" />
          <span className="text-sm text-error">{error}</span>
        </div>
      )}

      {/* Analyzed Content Preview */}
      {status === 'success' && analyzedContent && (
        <div className="p-4 bg-surface-light rounded-lg border border-success/20">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-text">{analyzedContent.title}</h4>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-dark"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <p className="text-sm text-text-muted mb-3">{analyzedContent.description}</p>
              <div className="flex items-center gap-4 text-xs text-text-muted">
                <span>~{analyzedContent.wordCount.toLocaleString()} words</span>
                <span>~{Math.ceil(analyzedContent.wordCount / 150)} min podcast</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Supported Sites */}
      <div className="text-xs text-text-muted">
        Works with most websites including blogs, news articles, product pages, and documentation.
      </div>
    </div>
  );
}
