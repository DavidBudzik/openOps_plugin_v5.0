// Card.tsx
// Requires CSS vars from boilerplate/base.html loaded in root index.html

interface CardProps {
  title: string;
  body: string;
}

export function Card({ title, body }: CardProps) {
  return (
    <div
      style={{
        background: 'var(--oo-bg-secondary)',
        border: '1px solid var(--oo-border-primary)',
        borderRadius: 'var(--oo-radius)',
        padding: 32,
        transition: 'background .25s ease',
      }}
      onMouseEnter={e => (e.currentTarget.style.background = 'var(--oo-bg-glass-4)')}
      onMouseLeave={e => (e.currentTarget.style.background = 'var(--oo-bg-secondary)')}
    >
      <div style={{
        font: '700 18px/1.4 var(--oo-font-body)',
        color: 'var(--oo-text-primary)',
        marginBottom: 8,
      }}>
        {title}
      </div>
      <div style={{
        font: '400 14px/1.6 var(--oo-font-body)',
        color: 'var(--oo-text-secondary)',
      }}>
        {body}
      </div>
    </div>
  );
}
