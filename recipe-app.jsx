// レシピからえらぶ — メイン画面

const RecipeApp = () => {
  const [source, setSource] = React.useState('omakase'); // 'omakase' | 'theme' | 'main'
  const [themeId, setThemeId] = React.useState(null);
  const [mainId, setMainId] = React.useState('saba');
  const [set, setSet] = React.useState(() => buildSet('saba', null));
  const [applyDate, setApplyDate] = React.useState('5/14 (木)');
  const [applied, setApplied] = React.useState(false);
  const proposalRef = React.useRef(null);

  const scrollToProposal = () => {
    setTimeout(() => {
      const el = proposalRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }, 50);
  };

  const handleOmakase = () => {
    const m = MAINS[Math.floor(Math.random() * MAINS.length)];
    setSource('omakase'); setThemeId(null); setMainId(m.id);
    setSet(buildSet(m.id, null));
    setApplied(false);
    scrollToProposal();
  };
  const handleTheme = (id) => {
    setSource('theme'); setThemeId(id);
    const m = MAINS[Math.floor(Math.random() * MAINS.length)];
    setMainId(m.id);
    setSet(buildSet(m.id, id));
    setApplied(false);
    scrollToProposal();
  };
  const handleMain = (id) => {
    setSource('main'); setMainId(id); setThemeId(null);
    setSet(buildSet(id, null));
    setApplied(false);
    scrollToProposal();
  };
  const handleRegen = () => {
    const m = MAINS[Math.floor(Math.random() * MAINS.length)];
    setMainId(m.id);
    setSet(buildSet(m.id, themeId));
    setApplied(false);
  };
  const handleChangeSlot = (slot) => {
    if (slot === 'main') {
      const others = MAINS.filter(m => m.id !== set.main.id);
      const next = others[Math.floor(Math.random() * others.length)];
      setMainId(next.id);
      setSet(buildSet(next.id, themeId));
    } else {
      const pool = slot === 'side' ? SIDES : slot === 'soup' ? SOUPS : RICES;
      const others = pool.filter(d => d.name !== set[slot].name);
      const next = others[Math.floor(Math.random() * others.length)] || pool[0];
      setSet({ ...set, [slot]: next });
    }
    setApplied(false);
  };
  const handleApply = () => {
    setApplied(true);
    setTimeout(() => setApplied(false), 2400);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-container)', fontFamily: 'var(--font-ja)', color: 'var(--text-primary)' }}
         data-screen-label="02 レシピからえらぶ">
      <KondateSidebar active="recipe" />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '24px 32px',
          background: 'var(--bg-base)',
          borderBottom: '1px solid var(--border-weak)',
          gap: 16, flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-tertiary)' }}>
              <span>献立</span>
              <Icon name="chevron-right" size={13} color="var(--icon-secondary)" />
              <span>レシピからえらぶ</span>
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2, margin: 0 }}>レシピから献立を作る</h1>
          </div>
          <a href="月間献立.html" style={{ textDecoration: 'none' }}>
            <Button variant="secondary" leading={<Icon name="calendar-days" size={18} color="var(--icon-primary)" />}>
              カレンダーに戻る
            </Button>
          </a>
        </div>

        {/* Tabs (matches the prior screen) */}
        <div style={{ padding: '0 32px', background: 'var(--bg-base)', borderBottom: '1px solid var(--border-weak)' }}>
          <div style={{ display: 'flex', gap: 4 }}>
            <a href="月間献立.html" style={{ textDecoration: 'none' }}>
              <button style={tabStyle(false)}>
                <Icon name="calendar" size={18} color="var(--icon-secondary)" />
                日付からつくる
              </button>
            </a>
            <button style={tabStyle(true)}>
              <Icon name="book-open" size={18} color="var(--icon-emphasis)" />
              レシピからえらぶ
            </button>
          </div>
        </div>

        <div style={{ padding: '32px 32px 96px', maxWidth: 1440, width: '100%' }}>
          {/* 1. Omakase hero */}
          <section style={{
            position: 'relative',
            background: 'linear-gradient(135deg, #6c6004 0%, #957500 100%)',
            borderRadius: 'var(--radius-l)',
            padding: '32px 36px',
            marginBottom: 48,
            color: '#fff',
            overflow: 'hidden',
            boxShadow: 'var(--elev-2)',
          }}>
            <div style={{
              position: 'absolute', right: -40, top: -40,
              width: 280, height: 280,
              background: 'rgba(255,255,255,0.06)',
              borderRadius: '50%',
            }} />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 280 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', background: 'rgba(255,255,255,0.18)', borderRadius: 999, fontSize: 13, fontWeight: 700, marginBottom: 16 }}>
                  <Icon name="sparkles" size={14} color="#fff" />
                  <span>最も簡単</span>
                </div>
                <h2 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.3, color: '#fff', margin: 0, marginBottom: 8 }}>
                  おまかせで献立を作る
                </h2>
                <p style={{ fontSize: 16, lineHeight: 1.7, color: 'rgba(255,255,255,0.92)', margin: 0, maxWidth: 540 }}>
                  主菜・副菜・汁物・主食をバランスよく自動生成します。栄養バランスとカロリーを考慮した1食分の献立を、ワンクリックでご提案。
                </p>
              </div>
              <button onClick={handleOmakase} style={{
                height: 56, padding: '0 28px',
                background: '#fff', color: 'var(--surface-primary)',
                border: 'none', borderRadius: 'var(--radius-basic)',
                fontFamily: 'var(--font-ja)', fontWeight: 700, fontSize: 17,
                cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 10,
                boxShadow: 'var(--elev-2)',
                whiteSpace: 'nowrap',
              }}>
                <Icon name="sparkles" size={20} color="var(--surface-primary)" />
                おまかせで生成
              </button>
            </div>
          </section>

          {/* 2. Themes */}
          <SectionRail title="テーマから選ぶ" sub="季節・行事・健康テーマに沿った献立をご提案">
            {THEMES.map(t => (
              <ThemeChooseCard key={t.id} theme={t}
                isSelected={source === 'theme' && themeId === t.id}
                onClick={() => handleTheme(t.id)} />
            ))}
          </SectionRail>

          {/* 3. Mains */}
          <SectionRail title="主菜から選ぶ" sub="メインの料理を決めて、残りの献立を自動構成">
            {MAINS.map(m => (
              <MainChooseCard key={m.id} main={m}
                isSelected={source === 'main' && mainId === m.id}
                onClick={() => handleMain(m.id)} />
            ))}
          </SectionRail>

          {/* 4 & 5 & 6. Proposal area */}
          <div ref={proposalRef} style={{ scrollMarginTop: 16 }}>
            <ProposalArea
              set={set}
              source={source}
              onChangeSlot={handleChangeSlot}
              onRegen={handleRegen}
              onApply={handleApply}
              applyDate={applyDate}
              setApplyDate={setApplyDate}
              applied={applied}
            />
          </div>
        </div>
      </main>

      {/* Floating chat */}
      <button title="営業相談チャット" style={{
        position: 'fixed', right: 24, bottom: 24,
        width: 56, height: 56, borderRadius: 999,
        background: 'var(--surface-primary)', border: 'none',
        boxShadow: 'var(--elev-3)', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50,
      }}>
        <Icon name="message-circle" size={24} color="#fff" />
      </button>

      {/* Toast */}
      {applied && (
        <div style={{
          position: 'fixed', bottom: 100, left: '50%', transform: 'translateX(-50%)',
          background: 'var(--surface-success)', color: '#fff',
          padding: '14px 24px', borderRadius: 'var(--radius-basic)',
          fontSize: 15, fontWeight: 700,
          display: 'flex', alignItems: 'center', gap: 10,
          boxShadow: 'var(--elev-4)', zIndex: 100,
        }}>
          <Icon name="check-circle-2" size={20} color="#fff" />
          {applyDate} の夕食に追加しました
        </div>
      )}
    </div>
  );
};

const tabStyle = (isActive) => ({
  display: 'inline-flex', alignItems: 'center', gap: 8,
  padding: '16px 24px', minHeight: 56,
  background: 'transparent', border: 'none',
  borderBottom: `3px solid ${isActive ? 'var(--surface-emphasis)' : 'transparent'}`,
  color: isActive ? 'var(--text-emphasis)' : 'var(--text-secondary)',
  fontFamily: 'var(--font-ja)', fontSize: 16,
  fontWeight: isActive ? 700 : 500,
  cursor: 'pointer', marginBottom: -1,
});

ReactDOM.createRoot(document.getElementById('root')).render(<RecipeApp />);
