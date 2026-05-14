// 献立365 — Sidebar (220px fixed)

const KondateSidebar = ({ active = 'menu' }) => {
  // active: home | menu | recipe | order | print
  const items = [
    { id: 'home',   label: 'ホーム', icon: 'home', href: 'home.html' },
    { id: 'menu',   label: '献立',   icon: 'calendar-days', href: 'menu.html' },
    { id: 'recipe', label: 'レシピ', icon: 'utensils', href: 'recipe.html' },
    { id: 'order',  label: '発注',   icon: 'package', href: 'order.html' },
  ];
  return (
    <aside style={{
      width: 220,
      flexShrink: 0,
      background: 'var(--bg-base)',
      borderRight: '1px solid var(--border-weak)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
    }}>
      <div style={{
        height: 72, padding: '0 20px',
        display: 'flex', alignItems: 'center', gap: 10,
        borderBottom: '1px solid var(--border-weak)',
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'var(--surface-emphasis)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon name="utensils" size={18} color="#fff" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          <span style={{ fontWeight: 700, fontSize: 17, color: 'var(--text-primary)', letterSpacing: '0.02em' }}>献立365</span>
          <span style={{ fontFamily: 'var(--font-en)', fontSize: 9, color: 'var(--text-tertiary)', letterSpacing: '0.08em', fontWeight: 500 }}>KONDATE 365</span>
        </div>
      </div>

      <nav style={{ padding: 12, flex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-tertiary)', padding: '8px 12px 6px', letterSpacing: '0.08em' }}>MENU</div>
        {items.map(it => {
          const isActive = active === it.id;
          return (
            <button key={it.id}
              onClick={() => it.href && (window.location.href = it.href)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                width: '100%', padding: '10px 12px',
                background: isActive ? 'var(--bg-emphasis)' : 'transparent',
                border: 'none', borderRadius: 'var(--radius-basic)',
                color: isActive ? 'var(--text-emphasis)' : 'var(--text-primary)',
                fontFamily: 'var(--font-ja)',
                fontWeight: isActive ? 700 : 500, fontSize: 16,
                cursor: 'pointer', textAlign: 'left',
                marginBottom: 4,
                minHeight: 48,
                position: 'relative',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--surface-subtle-hover)'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
            >
              {isActive && <div style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 3, background: 'var(--surface-emphasis)', borderRadius: 2 }} />}
              <Icon name={it.icon} size={18} color={isActive ? 'var(--icon-emphasis)' : 'var(--icon-primary)'} />
              {it.label}
            </button>
          );
        })}

        <div style={{ height: 1, background: 'var(--border-weak)', margin: '16px 8px' }} />

        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-tertiary)', padding: '8px 12px 6px', letterSpacing: '0.08em' }}>その他</div>
        {[
          { id: 'print',  label: '献立印刷', icon: 'printer', href: 'print.html' },
          { id: 'set',    label: '設定', icon: 'settings' },
        ].map(it => {
          const isActive = active === it.id;
          return (
            <button key={it.id}
              onClick={() => it.href && (window.location.href = it.href)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                width: '100%', padding: '10px 12px',
                background: isActive ? 'var(--bg-emphasis)' : 'transparent',
                border: 'none', borderRadius: 'var(--radius-basic)',
                color: isActive ? 'var(--text-emphasis)' : 'var(--text-primary)',
                fontFamily: 'var(--font-ja)',
                fontWeight: isActive ? 700 : 500, fontSize: 16,
                minHeight: 48,
                cursor: 'pointer', textAlign: 'left', marginBottom: 4,
                position: 'relative',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--surface-subtle-hover)'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
            >
              {isActive && <div style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 3, background: 'var(--surface-emphasis)', borderRadius: 2 }} />}
              <Icon name={it.icon} size={18} color={isActive ? 'var(--icon-emphasis)' : 'var(--icon-secondary)'} />
              {it.label}
            </button>
          );
        })}
      </nav>

      <div style={{ padding: 12, borderTop: '1px solid var(--border-weak)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 4px' }}>
          <div style={{
            width: 32, height: 32, borderRadius: 999,
            background: 'var(--surface-primary)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: 13, flexShrink: 0,
          }}>佐</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>佐藤 美咲</div>
            <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>管理栄養士</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

Object.assign(window, { KondateSidebar });
