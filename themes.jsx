// 献立365 — Theme cards (horizontal scroll)

const THEME_CARDS = [
  {
    title: '初夏の彩り',
    desc: '若葉の季節に合わせた、爽やかな酸味と緑黄色野菜を中心とした献立。',
    tags: ['季節', '5月', '緑黄色野菜'],
    img: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&h=400&fit=crop',
    accent: 'var(--surface-success)',
  },
  {
    title: '端午の節句',
    desc: 'こどもの日にちなんだ行事食。ちまきや柏餅を取り入れた特別献立です。',
    tags: ['行事食', '5/5', '伝統'],
    img: 'https://images.unsplash.com/photo-1617196701537-7329482cc9fe?w=600&h=400&fit=crop',
    accent: 'var(--surface-emphasis)',
  },
  {
    title: '旬のたけのこ',
    desc: '春から初夏にかけて出回る旬のたけのこを主役にした和食中心の構成。',
    tags: ['旬食材', '和食', '食物繊維'],
    img: 'https://images.unsplash.com/photo-1604908554027-980de26d8005?w=600&h=400&fit=crop',
    accent: 'var(--surface-caution)',
  },
  {
    title: '健康志向 減塩',
    desc: '塩分相当量2.0g以下を目標とした、出汁の旨味を活かす減塩献立。',
    tags: ['減塩', '高血圧', '健康'],
    img: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&h=400&fit=crop',
    accent: 'var(--surface-info)',
  },
  {
    title: '行事食 母の日',
    desc: '5月第二日曜の母の日に向けた、感謝を込めた華やかな御膳の献立です。',
    tags: ['行事食', '5月', '御膳'],
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop',
    accent: 'var(--surface-emphasis)',
  },
  {
    title: '彩り野菜',
    desc: '5色の野菜をバランス良く取り入れ、見た目も食欲を誘う栄養満点の構成。',
    tags: ['野菜', '栄養バランス', 'ビタミン'],
    img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=400&fit=crop',
    accent: 'var(--surface-success)',
  },
  {
    title: '高齢者向け 軟食',
    desc: '咀嚼・嚥下機能に配慮した、やわらかく食べやすい献立で安心の食事を。',
    tags: ['介護食', '軟食', '嚥下配慮'],
    img: 'https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=600&h=400&fit=crop',
    accent: 'var(--surface-info)',
  },
];

const ThemeCard = ({ theme }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: 300,
        flexShrink: 0,
        background: 'var(--bg-base)',
        border: '1px solid var(--border-weak)',
        borderRadius: 'var(--radius-l)',
        boxShadow: hover ? 'var(--elev-2)' : 'var(--elev-1)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'box-shadow 0.15s, transform 0.15s',
        transform: hover ? 'translateY(-2px)' : 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{
        position: 'relative',
        height: 160,
        backgroundImage: `url(${theme.img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
        <div style={{
          position: 'absolute',
          top: 12, left: 12,
          width: 4, height: 24,
          background: theme.accent,
          borderRadius: 2,
        }} />
      </div>
      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>{theme.title}</div>
        <div style={{
          fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.7,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
          overflow: 'hidden', minHeight: 48,
        }}>{theme.desc}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto', paddingTop: 4 }}>
          {theme.tags.map(t => <Chip key={t}>{t}</Chip>)}
        </div>
      </div>
    </div>
  );
};

const ThemeRail = () => {
  const railRef = React.useRef(null);
  const scroll = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };
  return (
    <div style={{ position: 'relative' }}>
      <div ref={railRef} style={{
        display: 'flex',
        gap: 16,
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
        paddingBottom: 8,
        scrollbarWidth: 'thin',
      }}>
        {THEME_CARDS.map(t => (
          <div key={t.title} style={{ scrollSnapAlign: 'start' }}>
            <ThemeCard theme={t} />
          </div>
        ))}
      </div>

      <button onClick={() => scroll(-1)} aria-label="前へ" style={{
        position: 'absolute', left: -20, top: 76,
        width: 48, height: 48, borderRadius: 999,
        background: 'var(--bg-base)',
        border: '1px solid var(--border-weak)',
        boxShadow: 'var(--elev-2)',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 2,
      }}>
        <Icon name="chevron-left" size={20} color="var(--icon-primary)" />
      </button>
      <button onClick={() => scroll(1)} aria-label="次へ" style={{
        position: 'absolute', right: -20, top: 76,
        width: 48, height: 48, borderRadius: 999,
        background: 'var(--bg-base)',
        border: '1px solid var(--border-weak)',
        boxShadow: 'var(--elev-2)',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 2,
      }}>
        <Icon name="chevron-right" size={20} color="var(--icon-primary)" />
      </button>
    </div>
  );
};

Object.assign(window, { ThemeRail });
