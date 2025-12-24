'use client';

import { useState } from 'react';
import { FileText, Link, Edit3, ListChecks, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ContentInput as ContentInputType } from '@/types';
import { Tabs, TabContent } from '@/components/ui';
import DocumentUpload from './DocumentUpload';
import UrlImport from './UrlImport';
import ScriptEditor from './ScriptEditor';
import GuidedForm from './GuidedForm';

interface ContentInputProps {
  value: ContentInputType;
  onChange: (value: ContentInputType) => void;
  className?: string;
}

const tabs = [
  { value: 'upload', label: 'Upload', icon: <Upload className="w-4 h-4" /> },
  { value: 'url', label: 'URL', icon: <Link className="w-4 h-4" /> },
  { value: 'script', label: 'Script', icon: <Edit3 className="w-4 h-4" /> },
  { value: 'guided', label: 'Guided', icon: <ListChecks className="w-4 h-4" /> },
];

export default function ContentInput({
  value,
  onChange,
  className,
}: ContentInputProps) {
  const handleTypeChange = (type: string) => {
    onChange({ ...value, type: type as ContentInputType['type'] });
  };

  return (
    <div className={cn('space-y-4', className)}>
      <label className="block text-sm font-medium text-text">
        <FileText className="inline w-4 h-4 mr-2" />
        Content Source
      </label>

      <Tabs
        tabs={tabs}
        value={value.type}
        onValueChange={handleTypeChange}
      >
        <TabContent value="upload">
          <DocumentUpload
            files={value.files || []}
            onChange={(files) => onChange({ ...value, files })}
          />
        </TabContent>

        <TabContent value="url">
          <UrlImport
            url={value.url || ''}
            onChange={(url) => onChange({ ...value, url })}
          />
        </TabContent>

        <TabContent value="script">
          <ScriptEditor
            script={value.script || ''}
            onChange={(script) => onChange({ ...value, script })}
          />
        </TabContent>

        <TabContent value="guided">
          <GuidedForm
            data={value.guidedData}
            onChange={(guidedData) => onChange({ ...value, guidedData })}
          />
        </TabContent>
      </Tabs>
    </div>
  );
}
