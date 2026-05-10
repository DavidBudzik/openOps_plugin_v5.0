// Tag.tsx
// Requires CSS vars from boilerplate/base.html loaded in root index.html

type TagColor = 'red' | 'cyan' | 'purple' | 'green' | 'orange' | 'pink';

const TAG_COLORS: Record<TagColor, { text: string; bg: string; border: string }> = {
  red:    { text: '#ea6d6d', bg: '#ea6d6d1a', border: '#ea6d6d33' },
  cyan:   { text: '#58c8b2', bg: '#58c8b21a', border: '#58c8b233' },
  purple: { text: '#9349e1', bg: '#9349e11a', border: '#9349e133' },
  green:  { text: '#78ce59', bg: '#78ce591a', border: '#78ce5933' },
  orange: { text: '#e9a333', bg: '#e9a3331a', border: '#e9a33333' },
  pink:   { text: '#db5ad6', bg: '#db5ad61a', border: '#db5ad633' },
};

export function Tag({ color, label }: { color: TagColor; label: string }) {
  const c = TAG_COLORS[color];
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      font: '700 11px/1 var(--oo-font-body)',
      letterSpacing: 1,
      textTransform: 'uppercase',
      padding: '4px 10px',
      borderRadius: 'var(--oo-radius-sm)',
      border: `1px solid ${c.border}`,
      background: c.bg,
      color: c.text,
    }}>
      {label}
    </span>
  );
}
