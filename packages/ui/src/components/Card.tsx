import type { CardProps } from '../types';

export function Card({ title, children }: CardProps) {
  return (
    <div
      style={{
        border: '1px solid #eaeaea',
        borderRadius: '8px',
        padding: '16px',
        margin: '8px',
      }}
    >
      <h3 style={{ margin: '0 0 8px' }}>{title}</h3>
      {children}
    </div>
  );
}
