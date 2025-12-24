'use client';

import { useState } from 'react';
import { Sparkles, ArrowRight, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGenerator } from '@/hooks/useGenerator';
import { Button, Card } from '@/components/ui';
import LanguageSelector from './LanguageSelector';
import StyleSelector from './StyleSelector';
import VoiceSelector from './VoiceSelector';
import LengthSelector from './LengthSelector';
import ContentInput from './ContentInput';

interface GeneratorWidgetProps {
  className?: string;
  compact?: boolean;
}

const steps = [
  { id: 1, title: 'Language', description: 'Choose podcast language' },
  { id: 2, title: 'Style', description: 'Select tone and format' },
  { id: 3, title: 'Voice', description: 'Pick your narrator(s)' },
  { id: 4, title: 'Length', description: 'Set episode duration' },
  { id: 5, title: 'Content', description: 'Add your content' },
];

export default function GeneratorWidget({ className, compact = false }: GeneratorWidgetProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);

  const {
    language,
    style,
    voiceMode,
    voices,
    length,
    content,
    setLanguage,
    setStyleTemplate,
    setCustomPrompt,
    setVoiceMode,
    setHostA,
    setHostB,
    setConversationType,
    setLength,
    setContent,
    isValid,
  } = useGenerator();

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return !!language;
      case 2:
        return !!style.template;
      case 3:
        return !!voices.hostA && (voiceMode === 'solo' || !!voices.hostB);
      case 4:
        return length >= 1 && length <= 45;
      case 5:
        return isValid();
      default:
        return false;
    }
  };

  const handleGenerate = async () => {
    if (!isValid()) return;

    setIsGenerating(true);
    // Simulate generation
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setIsGenerating(false);
    // In real app, redirect to results or show success
  };

  const nextStep = () => {
    if (currentStep < 5 && canProceed()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <Card
      variant="glass"
      padding="lg"
      className={cn('max-w-4xl mx-auto', className)}
    >
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-text mb-2">
          Create Your Podcast
        </h2>
        <p className="text-text-muted">
          Follow the steps below to generate your AI-powered podcast
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <button
                type="button"
                onClick={() => setCurrentStep(step.id)}
                className={cn(
                  'flex flex-col items-center gap-2 group',
                  step.id <= currentStep ? 'cursor-pointer' : 'cursor-not-allowed'
                )}
                disabled={step.id > currentStep}
              >
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-200',
                    step.id === currentStep
                      ? 'bg-primary text-white shadow-lg shadow-primary/30'
                      : step.id < currentStep
                      ? 'bg-success text-white'
                      : 'bg-surface-light text-text-muted'
                  )}
                >
                  {step.id < currentStep ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    step.id
                  )}
                </div>
                <div className="hidden sm:block text-center">
                  <div
                    className={cn(
                      'text-sm font-medium',
                      step.id === currentStep ? 'text-primary' : 'text-text-muted'
                    )}
                  >
                    {step.title}
                  </div>
                </div>
              </button>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'hidden sm:block w-full h-0.5 mx-2',
                    step.id < currentStep ? 'bg-success' : 'bg-surface-light'
                  )}
                  style={{ minWidth: '2rem' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="min-h-[400px] mb-8">
        {currentStep === 1 && (
          <div className="animate-fade-in">
            <LanguageSelector value={language} onChange={setLanguage} />
          </div>
        )}

        {currentStep === 2 && (
          <div className="animate-fade-in">
            <StyleSelector
              templateValue={style.template}
              customPromptValue={style.customPrompt}
              onTemplateChange={setStyleTemplate}
              onCustomPromptChange={setCustomPrompt}
            />
          </div>
        )}

        {currentStep === 3 && (
          <div className="animate-fade-in">
            <VoiceSelector
              language={language}
              voiceMode={voiceMode}
              hostA={voices.hostA}
              hostB={voices.hostB}
              conversationType={voices.conversationType}
              onVoiceModeChange={setVoiceMode}
              onHostAChange={setHostA}
              onHostBChange={setHostB}
              onConversationTypeChange={setConversationType}
            />
          </div>
        )}

        {currentStep === 4 && (
          <div className="animate-fade-in">
            <LengthSelector value={length} onChange={setLength} />
          </div>
        )}

        {currentStep === 5 && (
          <div className="animate-fade-in">
            <ContentInput value={content} onChange={setContent} />
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <Button
          variant="ghost"
          onClick={prevStep}
          disabled={currentStep === 1}
          leftIcon={<ChevronLeft className="w-4 h-4" />}
        >
          Back
        </Button>

        {currentStep < 5 ? (
          <Button
            onClick={nextStep}
            disabled={!canProceed()}
            rightIcon={<ChevronRight className="w-4 h-4" />}
          >
            Continue
          </Button>
        ) : (
          <Button
            onClick={handleGenerate}
            disabled={!isValid() || isGenerating}
            isLoading={isGenerating}
            leftIcon={!isGenerating && <Sparkles className="w-4 h-4" />}
            className="min-w-[180px]"
          >
            {isGenerating ? 'Generating...' : 'Generate Podcast'}
          </Button>
        )}
      </div>
    </Card>
  );
}
