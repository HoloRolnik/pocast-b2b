'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X, FileText, FileImage, FileCode } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatFileSize, getFileExtension } from '@/lib/utils';

interface DocumentUploadProps {
  files: File[];
  onChange: (files: File[]) => void;
  maxFiles?: number;
  maxSize?: number;
}

const acceptedTypes = {
  'application/pdf': ['.pdf'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
  'text/plain': ['.txt'],
  'text/markdown': ['.md'],
};

const fileIcons: Record<string, typeof FileText> = {
  pdf: FileText,
  docx: FileText,
  pptx: FileImage,
  txt: FileCode,
  md: FileCode,
};

export default function DocumentUpload({
  files,
  onChange,
  maxFiles = 5,
  maxSize = 50 * 1024 * 1024, // 50MB
}: DocumentUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const newFiles = [...files, ...acceptedFiles].slice(0, maxFiles);
      onChange(newFiles);
    },
    [files, maxFiles, onChange]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: acceptedTypes,
    maxFiles: maxFiles - files.length,
    maxSize,
    disabled: files.length >= maxFiles,
  });

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    onChange(newFiles);
  };

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={cn(
          'relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 cursor-pointer',
          'flex flex-col items-center justify-center text-center',
          isDragActive && !isDragReject && 'border-primary bg-primary/5',
          isDragReject && 'border-error bg-error/5',
          !isDragActive && 'border-border hover:border-primary/50 bg-surface-light',
          files.length >= maxFiles && 'opacity-50 cursor-not-allowed'
        )}
      >
        <input {...getInputProps()} />

        <div
          className={cn(
            'w-16 h-16 rounded-full flex items-center justify-center mb-4',
            isDragActive && !isDragReject
              ? 'bg-primary/20'
              : isDragReject
              ? 'bg-error/20'
              : 'bg-surface'
          )}
        >
          <Upload
            className={cn(
              'w-8 h-8',
              isDragActive && !isDragReject
                ? 'text-primary'
                : isDragReject
                ? 'text-error'
                : 'text-text-muted'
            )}
          />
        </div>

        {isDragReject ? (
          <p className="text-error font-medium">File type not accepted</p>
        ) : isDragActive ? (
          <p className="text-primary font-medium">Drop files here...</p>
        ) : (
          <>
            <p className="text-text font-medium mb-1">
              Drag & drop files here, or click to browse
            </p>
            <p className="text-sm text-text-muted">
              PDF, DOCX, PPTX, TXT, MD up to {formatFileSize(maxSize)}
            </p>
          </>
        )}

        {files.length > 0 && (
          <p className="text-xs text-text-muted mt-2">
            {files.length} of {maxFiles} files uploaded
          </p>
        )}
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => {
            const ext = getFileExtension(file.name).toLowerCase();
            const Icon = fileIcons[ext] || FileText;

            return (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center gap-3 p-3 bg-surface rounded-lg border border-border"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text truncate">{file.name}</p>
                  <p className="text-xs text-text-muted">{formatFileSize(file.size)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="p-1.5 rounded-lg text-text-muted hover:text-error hover:bg-error/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
