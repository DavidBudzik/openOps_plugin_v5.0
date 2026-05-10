// Navbar.tsx
// Requires CSS vars from boilerplate/base.html loaded in root index.html

export function Navbar() {
  return (
    <nav style={{
      width: '100%',
      height: 74,
      background: 'var(--oo-bg-primary)',
      borderBottom: '1px solid var(--oo-border-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 64px',
      fontFamily: 'var(--oo-font-body)',
      flexShrink: 0,
    }}>
      <img
        src="/assets/logos/openOps_logo_inline_white.svg"
        alt="OpenOps"
        style={{ height: 28, width: 'auto', display: 'block', flexShrink: 0 }}
      />
      <div style={{ display: 'flex', gap: 32, font: '500 14px/1 var(--oo-font-body)', color: 'var(--oo-text-secondary)' }}>
        {['Product', 'Solutions', 'Case studies', 'Pricing'].map(label => (
          <a key={label} href="#" style={{ color: 'inherit', textDecoration: 'none' }}>{label}</a>
        ))}
      </div>
      <button style={{
        background: 'var(--oo-brand-green)',
        color: 'var(--oo-text-on-accent)',
        border: 'none',
        borderRadius: 'var(--oo-radius-md)',
        padding: '10px 16px',
        font: '500 14px/1 var(--oo-font-body)',
        cursor: 'pointer',
        transition: 'opacity .2s',
      }}>
        Get Started
      </button>
    </nav>
  );
}
