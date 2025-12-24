'use client';

import { Plus, X, MessageSquare, Megaphone } from 'lucide-react';
import { GuidedFormData } from '@/types';
import { Input, Textarea, Button } from '@/components/ui';

interface GuidedFormProps {
  data?: GuidedFormData;
  onChange: (data: GuidedFormData) => void;
}

const emptyData: GuidedFormData = {
  companyName: '',
  productDescription: '',
  targetAudience: '',
  keyMessages: [''],
  podcastGoal: '',
  callToAction: '',
  additionalContext: '',
};

export default function GuidedForm({ data, onChange }: GuidedFormProps) {
  const formData = data || emptyData;

  const updateField = <K extends keyof GuidedFormData>(
    field: K,
    value: GuidedFormData[K]
  ) => {
    onChange({ ...formData, [field]: value });
  };

  const addKeyMessage = () => {
    if (formData.keyMessages.length < 5) {
      updateField('keyMessages', [...formData.keyMessages, '']);
    }
  };

  const updateKeyMessage = (index: number, value: string) => {
    const newMessages = [...formData.keyMessages];
    newMessages[index] = value;
    updateField('keyMessages', newMessages);
  };

  const removeKeyMessage = (index: number) => {
    if (formData.keyMessages.length > 1) {
      const newMessages = formData.keyMessages.filter((_, i) => i !== index);
      updateField('keyMessages', newMessages);
    }
  };

  return (
    <div className="space-y-6">
      {/* Company & Product */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-text flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-xs text-primary font-bold">1</span>
          </div>
          About Your Business
        </h4>

        <Input
          label="Company Name"
          placeholder="e.g., Acme Corporation"
          value={formData.companyName}
          onChange={(e) => updateField('companyName', e.target.value)}
        />

        <Textarea
          label="Product or Service Description"
          placeholder="What are you promoting? Describe your product, service, or topic..."
          value={formData.productDescription}
          onChange={(e) => updateField('productDescription', e.target.value)}
          className="min-h-[100px]"
        />
      </div>

      {/* Target Audience */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-text flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-xs text-primary font-bold">2</span>
          </div>
          Target Audience
        </h4>

        <Textarea
          label="Who is this podcast for?"
          placeholder="Describe your ideal listener: their role, industry, pain points..."
          value={formData.targetAudience}
          onChange={(e) => updateField('targetAudience', e.target.value)}
          className="min-h-[80px]"
        />
      </div>

      {/* Key Messages */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-text flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-xs text-primary font-bold">3</span>
          </div>
          Key Messages
          <span className="text-xs text-text-muted font-normal ml-auto">
            {formData.keyMessages.length}/5
          </span>
        </h4>

        <div className="space-y-3">
          {formData.keyMessages.map((message, index) => (
            <div key={index} className="flex gap-2">
              <div className="flex-1">
                <Input
                  placeholder={`Key message ${index + 1}`}
                  value={message}
                  onChange={(e) => updateKeyMessage(index, e.target.value)}
                  leftIcon={<MessageSquare className="w-4 h-4" />}
                />
              </div>
              {formData.keyMessages.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeKeyMessage(index)}
                  className="p-2.5 rounded-lg text-text-muted hover:text-error hover:bg-error/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          ))}

          {formData.keyMessages.length < 5 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={addKeyMessage}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Add another message
            </Button>
          )}
        </div>
      </div>

      {/* Podcast Goal */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-text flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-xs text-primary font-bold">4</span>
          </div>
          Podcast Goal
        </h4>

        <Textarea
          label="What should listeners take away?"
          placeholder="What action or understanding do you want listeners to have after listening?"
          value={formData.podcastGoal}
          onChange={(e) => updateField('podcastGoal', e.target.value)}
          className="min-h-[80px]"
        />
      </div>

      {/* Call to Action */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-text flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-xs text-primary font-bold">5</span>
          </div>
          Call to Action
        </h4>

        <Input
          label="What should listeners do next?"
          placeholder="e.g., Visit our website, book a demo, sign up for free trial..."
          value={formData.callToAction}
          onChange={(e) => updateField('callToAction', e.target.value)}
          leftIcon={<Megaphone className="w-4 h-4" />}
        />
      </div>

      {/* Additional Context */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-text flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-surface-light flex items-center justify-center">
            <span className="text-xs text-text-muted font-bold">+</span>
          </div>
          Additional Context
          <span className="text-xs text-text-muted font-normal">(Optional)</span>
        </h4>

        <Textarea
          placeholder="Any additional information, competitor differentiators, specific terminology to use..."
          value={formData.additionalContext || ''}
          onChange={(e) => updateField('additionalContext', e.target.value)}
          className="min-h-[80px]"
        />
      </div>
    </div>
  );
}
