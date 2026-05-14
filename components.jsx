// 献立365 — Atomic components

const Icon = ({ name, size = 18, color = 'currentColor', strokeWidth = 1.75 }) => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = '';
    const el = document.createElement('i');
    el.setAttribute('data-lucide', name);
    el.style.color = color;
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    ref.current.appendChild(el);
    window.lucide.createIcons({ attrs: { 'stroke-width': strokeWidth, width: size, height: size } });
  }, [name, size, color, strokeWidth]);
  return <span ref={ref} style={{ display: 'inline-flex', width: size, height: size, color, flexShrink: 0 }} />;
};

const Button = ({ variant = 'primary', size = 'md', leading, children, onClick, type = 'button', style }) => {
  const variants = {
    primary:   { bg: 'var(--surface-primary)',   color: 'var(--text-on-surface)', hover: 'var(--surface-primary-hover)', border: 'transparent' },
    emphasis:  { bg: 'var(--surface-emphasis)',  color: 'var(--text-on-surface)', hover: 'var(--surface-emphasis-hover)', border: 'transparent' },
    secondary: { bg: 'var(--bg-base)', color: 'var(--text-primary)', hover: 'var(--bg-container)', border: 'var(--border-weak)' },
    subtle:    { bg: 'transparent', color: 'var(--text-primary)', hover: 'var(--surface-subtle)', border: 'transparent' },
  };
  const sizes = {
    sm: { padding: '0 14px', fontSize: 14, height: 40, minWidth: 44 },
    md: { padding: '0 20px', fontSize: 16, height: 48, minWidth: 48 },
    lg: { padding: '0 28px', fontSize: 18, height: 56, minWidth: 56 },
  };
  const v = variants[variant];
  const s = sizes[size];
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type={type}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? v.hover : v.bg,
        color: v.color,
        border: `1px solid ${v.border}`,
        borderRadius: 'var(--radius-basic)',
        fontFamily: 'var(--font-ja)',
        fontWeight: 700,
        cursor: 'pointer',
        transition: 'background 0.15s, box-shadow 0.15s',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        whiteSpace: 'nowrap',
        ...s,
        ...style,
      }}
    >
      {leading && <span style={{ display: 'inline-flex' }}>{leading}</span>}
      {children}
    </button>
  );
};

const Pill = ({ variant = 'emphasis', children }) => {
  const variants = {
    emphasis: { bg: 'var(--surface-emphasis)', color: '#fff' },
    success:  { bg: 'var(--surface-success)',  color: '#fff' },
    caution:  { bg: 'var(--surface-caution)',  color: '#5a3d04' },
    info:     { bg: 'var(--surface-info)',     color: '#fff' },
    neutral:  { bg: 'var(--surface-secondary)', color: 'var(--text-primary)' },
  };
  const v = variants[variant];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 8px', borderRadius: 'var(--radius-full)',
      fontSize: 10, fontWeight: 700,
      background: v.bg, color: v.color,
      whiteSpace: 'nowrap', letterSpacing: '0.02em',
    }}>{children}</span>
  );
};

const Chip = ({ children }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center',
    padding: '4px 12px',
    background: 'var(--bg-container)',
    border: '1px solid var(--border-weak)',
    borderRadius: 'var(--radius-full)',
    fontSize: 13, fontWeight: 500,
    color: 'var(--text-secondary)',
    whiteSpace: 'nowrap',
  }}>{children}</span>
);

Object.assign(window, { Icon, Button, Pill, Chip });
