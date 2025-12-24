'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface AccordionItem {
  value: string;
  trigger: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  type?: 'single' | 'multiple';
  defaultValue?: string | string[];
  className?: string;
}

export default function Accordion({
  items,
  type = 'single',
  defaultValue,
  className,
}: AccordionProps) {
  return (
    <AccordionPrimitive.Root
      type={type as 'single'}
      defaultValue={defaultValue as string}
      collapsible
      className={cn('space-y-2', className)}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.value}
          value={item.value}
          className="bg-surface rounded-lg overflow-hidden border border-border"
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger
              className={cn(
                'flex items-center justify-between w-full px-6 py-4 text-left',
                'text-text font-medium',
                'hover:bg-surface-light transition-colors duration-200',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset',
                'group'
              )}
            >
              {item.trigger}
              <ChevronDown
                className={cn(
                  'w-5 h-5 text-text-muted transition-transform duration-200',
                  'group-data-[state=open]:rotate-180'
                )}
              />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content
            className={cn(
              'overflow-hidden',
              'data-[state=open]:animate-accordion-down',
              'data-[state=closed]:animate-accordion-up'
            )}
          >
            <div className="px-6 pb-4 text-text-muted">{item.content}</div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
