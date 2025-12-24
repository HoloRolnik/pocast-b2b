'use client';

import { Sparkles, Copy, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { estimateReadingTime } from '@/lib/utils';
import { Textarea, Button } from '@/components/ui';

interface ScriptEditorProps {
  script: string;
  onChange: (script: string) => void;
}

const templates = [
  {
    name: 'Product Introduction',
    content: `Welcome to [Company Name]! Today, we're excited to introduce [Product Name].

[Product Name] is designed to help [target audience] solve [problem].

Key features include:
1. [Feature 1] - [Brief description]
2. [Feature 2] - [Brief description]
3. [Feature 3] - [Brief description]

What sets us apart is [unique value proposition].

Ready to get started? Visit [website] or contact us at [contact info].`,
  },
  {
    name: 'Industry Update',
    content: `Welcome to this week's industry update.

The big news this week: [Main headline]

Here's what you need to know:
- [Key point 1]
- [Key point 2]
- [Key point 3]

What this means for you: [Analysis/implications]

Looking ahead: [Future outlook]

That's all for this update. Stay informed!`,
  },
  {
    name: 'Case Study',
    content: `Today we're sharing the story of [Company/Client Name].

The Challenge:
[Describe the problem they faced]

The Solution:
[Describe how your product/service helped]

The Results:
- [Metric 1]: [Result]
- [Metric 2]: [Result]
- [Metric 3]: [Result]

In the words of [Client Name]: "[Testimonial quote]"

Want similar results? Let's talk.`,
  },
];

export default function ScriptEditor({ script, onChange }: ScriptEditorProps) {
  const wordCount = script.trim().split(/\s+/).filter(Boolean).length;
  const estimatedMinutes = estimateReadingTime(script);

  const handleTemplate = (content: string) => {
    onChange(content);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(script);
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="space-y-4">
      {/* Template Suggestions */}
      <div>
        <p className="text-sm text-text-muted mb-2">Start with a template:</p>
        <div className="flex flex-wrap gap-2">
          {templates.map((template) => (
            <button
              key={template.name}
              type="button"
              onClick={() => handleTemplate(template.content)}
              className="px-3 py-1.5 text-sm bg-surface-light text-text-muted rounded-lg hover:bg-surface hover:text-text transition-colors"
            >
              {template.name}
            </button>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="relative">
        <Textarea
          value={script}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write your podcast script here, or use a template above to get started..."
          className="min-h-[250px] font-mono text-sm"
        />

        {/* Toolbar */}
        {script.length > 0 && (
          <div className="absolute bottom-3 right-3 flex gap-1">
            <button
              type="button"
              onClick={handleCopy}
              className="p-1.5 rounded-lg text-text-muted hover:text-text hover:bg-surface-light transition-colors"
              title="Copy script"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="p-1.5 rounded-lg text-text-muted hover:text-error hover:bg-error/10 transition-colors"
              title="Clear script"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between p-3 bg-surface-light rounded-lg">
        <div className="flex items-center gap-4 text-sm">
          <span className="text-text-muted">
            Words: <span className="text-text font-medium">{wordCount.toLocaleString()}</span>
          </span>
          <span className="text-text-muted">
            Est. duration: <span className="text-text font-medium">{estimatedMinutes} min</span>
          </span>
        </div>

        {/* AI Assist (Future Feature) */}
        <Button variant="ghost" size="sm" disabled>
          <Sparkles className="w-4 h-4 mr-1.5" />
          AI Assist
        </Button>
      </div>

      {/* Tips */}
      <div className="text-xs text-text-muted space-y-1">
        <p>Tips for great scripts:</p>
        <ul className="list-disc list-inside pl-2 space-y-0.5">
          <li>Use short sentences for better speech synthesis</li>
          <li>Include natural pauses with punctuation</li>
          <li>Spell out numbers and abbreviations</li>
        </ul>
      </div>
    </div>
  );
}
