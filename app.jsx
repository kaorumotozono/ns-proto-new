// 献立365 — Main app

const { useState } = React;

const Header = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '24px 32px',
    background: 'var(--bg-base)',
    borderBottom: '1px solid var(--border-weak)',
    gap: 16,
    flexWrap: 'wrap',
  }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-tertiary)', fontWeight: 500 }}>
        <span>献立</span>
        <Icon name="chevron-right" size={13} color="var(--icon-secondary)" />
        <span>月間献立</span>
      </div>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>今月の献立</h1>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Button variant="secondary" leading={<Icon name="sliders-horizontal" size={18} color="var(--icon-primary)" />}>
        詳細設定
      </Button>
      <Button variant="emphasis" leading={<Icon name="sparkles" size={18} color="#fff" />}>
        自動生成
      </Button>
    </div>
  </div>
);

const TabBar = ({ active, onChange }) => {
  const tabs = [
    { id: 'date',   label: '日付からつくる', icon: 'calendar' },
    { id: 'recipe', label: 'レシピからえらぶ', icon: 'book-open' },
  ];
  return (
    <div style={{
      display: 'flex',
      gap: 4,
      borderBottom: '1px solid var(--border-weak)',
      paddingLeft: 4,
    }}>
      {tabs.map(t => {
        const isActive = active === t.id;
        return (
          <button key={t.id} onClick={() => onChange(t.id)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '16px 24px',
              minHeight: 56,
              background: 'transparent',
              border: 'none',
              borderBottom: `3px solid ${isActive ? 'var(--surface-emphasis)' : 'transparent'}`,
              color: isActive ? 'var(--text-emphasis)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-ja)',
              fontSize: 16,
              fontWeight: isActive ? 700 : 500,
              cursor: 'pointer',
              marginBottom: -1,
              transition: 'color 0.15s, border-color 0.15s',
            }}
          >
            <Icon name={t.icon} size={18} color={isActive ? 'var(--icon-emphasis)' : 'var(--icon-secondary)'} />
            {t.label}
          </button>
        );
      })}
    </div>
  );
};

const MonthSwitcher = ({ month, year, onPrev, onNext }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <button onClick={onPrev} style={{
        width: 48, height: 48, borderRadius: 'var(--radius-basic)',
        background: 'var(--bg-base)', border: '1px solid var(--border-weak)',
        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name="chevron-left" size={20} color="var(--icon-primary)" />
      </button>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, padding: '0 8px' }}>
        <span style={{ fontFamily: 'var(--font-en)', fontSize: 15, color: 'var(--text-tertiary)', fontWeight: 500 }}>{year}</span>
        <span style={{ fontFamily: 'var(--font-en)', fontSize: 32, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>{month}</span>
        <span style={{ fontSize: 18, color: 'var(--text-secondary)', fontWeight: 700 }}>月</span>
      </div>
      <button onClick={onNext} style={{
        width: 48, height: 48, borderRadius: 'var(--radius-basic)',
        background: 'var(--bg-base)', border: '1px solid var(--border-weak)',
        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name="chevron-right" size={20} color="var(--icon-primary)" />
      </button>
      <Button variant="secondary" size="sm">今月</Button>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 14, flexWrap: 'wrap' }}>
      <span style={{ color: 'var(--text-tertiary)', fontWeight: 700, letterSpacing: '0.04em' }}>区分:</span>
      {[
        { c: 'var(--surface-info)',     l: '朝（汁物）' },
        { c: 'var(--surface-emphasis)', l: '昼（主菜）' },
        { c: 'var(--surface-success)',  l: '夕（主菜）' },
      ].map(x => (
        <span key={x.l} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-primary)', fontWeight: 500 }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, background: x.c }} />
          {x.l}
        </span>
      ))}
    </div>
  </div>
);

const SectionHeader = ({ icon, title, sub, right }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, gap: 16, flexWrap: 'wrap' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{
        width: 40, height: 40, borderRadius: 'var(--radius-basic)',
        background: 'var(--bg-emphasis)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name={icon} size={20} color="var(--icon-emphasis)" />
      </div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>{title}</div>
        {sub && <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginTop: 4 }}>{sub}</div>}
      </div>
    </div>
    {right}
  </div>
);

const App = () => {
  const [tab, setTab] = useState('date');
  const [selectedDay, setSelectedDay] = useState(13);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-container)', fontFamily: 'var(--font-ja)', color: 'var(--text-primary)' }}
         data-screen-label="01 月間献立">
      <KondateSidebar active="menu" />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Header />

        <div style={{ padding: '24px 32px 96px', maxWidth: 1440, width: '100%' }}>
          {/* Tabs */}
          <TabBar active={tab} onChange={setTab} />

          {/* Calendar Section */}
          <section style={{ marginTop: 28 }}>
            <MonthSwitcher year={2026} month={5} onPrev={() => {}} onNext={() => {}} />
            <MonthCalendar selectedDay={selectedDay} onSelectDay={setSelectedDay} />

            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
              marginTop: 20, padding: '16px 20px',
              background: 'var(--bg-base)',
              border: '1px solid var(--border-weak)',
              borderRadius: 'var(--radius-basic)',
              flexWrap: 'wrap',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icon name="info" size={18} color="var(--icon-info)" />
                <span style={{ fontSize: 15, color: 'var(--text-primary)', lineHeight: 1.6 }}>
                  日付セルをクリックすると献立を編集できます。
                  <span style={{ color: 'var(--text-emphasis)', fontWeight: 700, marginLeft: 6 }}>5月13日（火）</span>
                  <span style={{ color: 'var(--text-secondary)' }}>を選択中</span>
                </span>
              </div>
              <Button variant="primary" leading={<Icon name="pencil" size={16} color="#fff" />}>選択日を編集する</Button>
            </div>
          </section>

          {/* Theme Section */}
          <section style={{ marginTop: 48 }}>
            <SectionHeader
              icon="bookmark"
              title="テーマから選ぶ"
              sub="月の献立を、季節・行事・栄養テーマからまとめて作成"
              right={<Button variant="secondary" size="sm" leading={<Icon name="arrow-right" size={16} color="var(--icon-primary)" />}>すべて見る</Button>}
            />
            <ThemeRail />
          </section>
        </div>
      </main>

      {/* Floating chat */}
      <button title="営業相談チャット" style={{
        position: 'fixed',
        right: 24, bottom: 24,
        width: 56, height: 56,
        borderRadius: 999,
        background: 'var(--surface-primary)',
        border: 'none',
        boxShadow: 'var(--elev-3)',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 50,
        transition: 'background 0.15s',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-primary-hover)'}
      onMouseLeave={e => e.currentTarget.style.background = 'var(--surface-primary)'}
      >
        <Icon name="message-circle" size={24} color="#fff" />
      </button>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
