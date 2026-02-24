/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { ElementType, ComponentPropsWithoutRef } from 'react';
import { useSmartsupp } from '@/hooks/useSmartsupp';

type ChatButtonProps<T extends ElementType> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

export default function ChatButton<T extends ElementType = 'button'>({
  as,
  children,
  onClick,
  ...props
}: ChatButtonProps<T>) {
  const Component = as || 'button';
  const { openChat } = useSmartsupp();

  const handleClick = (e: any) => {
    openChat();
    if (onClick) onClick(e);
  };

  return (
    <Component onClick={handleClick} {...props}>
      {children}
    </Component>
  );
}
