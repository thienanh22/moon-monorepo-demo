import type { ButtonProps } from '../types';

export function Button({ label, onClick, variant = 'primary', disabled = false }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: '8px 16px',
        background: variant === 'primary' ? '#0070f3' : '#fff',
        color: variant === 'primary' ? '#fff' : '#0070f3',
        border: '1px solid #0070f3',
        borderRadius: '4px',
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      {label}
    </button>
  );
}
