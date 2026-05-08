import type { ReactNode } from 'react';

export interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export interface CardProps {
  title: string;
  children: ReactNode;
}
