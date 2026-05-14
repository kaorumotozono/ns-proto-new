// レシピからえらぶ — 横スクロールカード（Airbnb式）
// 主要なオブジェクトは「献立セット」(KondateSet)。テーマ/主菜選択でセットが再構成される。

const { useState, useRef, useMemo } = React;

// ============================================================================
// DATA
// ============================================================================

const FOOD_IMG = (id, w = 600, h = 400) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop`;

const THEMES = [
  { id: 'shoka',  title: '初夏のおすすめ献立', desc: '若葉の季節、爽やかな酸味と緑黄色野菜', tags: ['季節', '5月'], img: FOOD_IMG('photo-1611143669185-af224c5e3252'), accent: 'var(--surface-success)' },
  { id: 'genen',  title: '減塩メニュー', desc: '塩分2.0g以下、出汁の旨味を活かす', tags: ['減塩', '健康'], img: FOOD_IMG('photo-1604908176997-125f25cc6f3d'), accent: 'var(--surface-info)' },
  { id: 'gyoji',  title: '行事食 母の日', desc: '感謝を込めた華やかな御膳', tags: ['行事食', '5/10'], img: FOOD_IMG('photo-1565299624946-b28f40a0ae38'), accent: 'var(--surface-emphasis)' },
  { id: 'iro',    title: '彩り野菜', desc: '5色の野菜をバランスよく取り入れる', tags: ['野菜', 'ビタミン'], img: FOOD_IMG('photo-1540420773420-3366772f4999'), accent: 'var(--surface-success)' },
  { id: 'soft',   title: '高齢者向け 軟食', desc: 'やわらかく食べやすい安心の食事', tags: ['介護食', '嚥下配慮'], img: FOOD_IMG('photo-1598866594230-a7c12756260f'), accent: 'var(--surface-info)' },
  { id: 'tango',  title: '端午の節句', desc: 'こどもの日、ちまき・柏餅を取り入れて', tags: ['行事食', '5/5'], img: FOOD_IMG('photo-1617196701537-7329482cc9fe'), accent: 'var(--surface-emphasis)' },
  { id: 'take',   title: '旬のたけのこ', desc: '春から初夏の旬を主役に', tags: ['旬食材', '和食'], img: FOOD_IMG('photo-1604908554027-980de26d8005'), accent: 'var(--surface-caution)' },
];

const MAINS = [
  { id: 'saba',  name: '鯖の味噌煮', cat: '魚', kcal: 220, salt: 1.6, img: FOOD_IMG('photo-1606491956689-2ea866880c84') },
  { id: 'teri',  name: '鶏の照り焼き', cat: '肉', kcal: 280, salt: 1.4, img: FOOD_IMG('photo-1562967914-608f82629710') },
  { id: 'shoga', name: '豚の生姜焼き', cat: '肉', kcal: 320, salt: 1.5, img: FOOD_IMG('photo-1606851094291-6efae152bb87') },
  { id: 'hamb',  name: '和風ハンバーグ', cat: '肉', kcal: 340, salt: 1.7, img: FOOD_IMG('photo-1583224964978-2257b960c3d3') },
  { id: 'sake',  name: '鮭の塩焼き', cat: '魚', kcal: 200, salt: 1.2, img: FOOD_IMG('photo-1546069901-ba9599a7e63c') },
  { id: 'tenp',  name: '海老の天ぷら', cat: '魚', kcal: 290, salt: 1.0, img: FOOD_IMG('photo-1565299585323-38d6b0865b47') },
  { id: 'nikuj', name: '肉じゃが', cat: '肉', kcal: 260, salt: 1.8, img: FOOD_IMG('photo-1606755962773-d324e0a13086') },
  { id: 'agedf', name: '揚げ出し豆腐', cat: '豆腐', kcal: 180, salt: 1.3, img: FOOD_IMG('photo-1607330289024-1535c6b4e1c1') },
];

const SIDES = [
  { name: 'ほうれん草の胡麻和え', kcal: 60, salt: 0.6, img: FOOD_IMG('photo-1640719028782-8230eee076c4', 200, 200) },
  { name: 'ひじきの煮物', kcal: 80, salt: 0.9, img: FOOD_IMG('photo-1543353071-10c8ba85a904', 200, 200) },
  { name: '春雨サラダ', kcal: 70, salt: 0.5, img: FOOD_IMG('photo-1565958011703-44f9829ba187', 200, 200) },
  { name: '切干大根', kcal: 65, salt: 0.8, img: FOOD_IMG('photo-1606755962773-d324e0a13086', 200, 200) },
];
const SOUPS = [
  { name: '豆腐とわかめの味噌汁', kcal: 45, salt: 1.2, img: FOOD_IMG('photo-1604908176997-125f25cc6f3d', 200, 200) },
  { name: 'すまし汁', kcal: 30, salt: 1.0, img: FOOD_IMG('photo-1626804475297-41608ea09aeb', 200, 200) },
  { name: '豚汁', kcal: 110, salt: 1.5, img: FOOD_IMG('photo-1607301406259-dfb186e15de8', 200, 200) },
];
const RICES = [
  { name: '白米（150g）', kcal: 240, salt: 0.0, img: FOOD_IMG('photo-1547928576-b822bc410bdf', 200, 200) },
  { name: '十穀米（150g）', kcal: 235, salt: 0.0, img: FOOD_IMG('photo-1551183053-bf91a1d81141', 200, 200) },
  { name: '梅ご飯（150g）', kcal: 245, salt: 0.4, img: FOOD_IMG('photo-1569718212165-3a8278d5f624', 200, 200) },
];

const buildSet = (mainId, themeId) => {
  const main = MAINS.find(m => m.id === mainId) || MAINS[0];
  // deterministic but feels varied
  const seed = (main.name + (themeId || '')).length;
  return {
    main,
    side: SIDES[seed % SIDES.length],
    soup: SOUPS[seed % SOUPS.length],
    rice: RICES[seed % RICES.length],
    themeId,
  };
};

const sumNutri = (set) => {
  const dishes = [set.main, set.side, set.soup, set.rice];
  return {
    kcal: dishes.reduce((a, d) => a + d.kcal, 0),
    salt: +dishes.reduce((a, d) => a + d.salt, 0).toFixed(1),
  };
};

// ============================================================================
// LAYOUT — HORIZONTAL RAIL (Airbnb-like)
// ============================================================================

const SectionRail = ({ title, sub, children }) => {
  const railRef = useRef(null);
  const scroll = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };
  return (
    <section style={{ marginBottom: 48 }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16, gap: 16 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, margin: 0 }}>{title}</h2>
          {sub && <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>{sub}</div>}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => scroll(-1)} aria-label="前へ" style={railArrowStyle}>
            <Icon name="chevron-left" size={20} color="var(--icon-primary)" />
          </button>
          <button onClick={() => scroll(1)} aria-label="次へ" style={railArrowStyle}>
            <Icon name="chevron-right" size={20} color="var(--icon-primary)" />
          </button>
        </div>
      </div>
      <div ref={railRef} style={{
        display: 'flex',
        gap: 16,
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
        paddingBottom: 12,
        scrollbarWidth: 'thin',
      }}>
        {children}
      </div>
    </section>
  );
};

const railArrowStyle = {
  width: 44, height: 44, borderRadius: 999,
  background: 'var(--bg-base)',
  border: '1px solid var(--border-weak)',
  cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  flexShrink: 0,
};

// ============================================================================
// CARDS
// ============================================================================

const ThemeChooseCard = ({ theme, isSelected, onClick }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        scrollSnapAlign: 'start',
        width: 300, flexShrink: 0,
        background: 'var(--bg-base)',
        border: `2px solid ${isSelected ? 'var(--surface-emphasis)' : 'var(--border-weak)'}`,
        borderRadius: 'var(--radius-l)',
        boxShadow: hover || isSelected ? 'var(--elev-2)' : 'var(--elev-1)',
        overflow: 'hidden', cursor: 'pointer',
        transition: 'box-shadow 0.15s, border-color 0.15s, transform 0.15s',
        transform: hover ? 'translateY(-2px)' : 'none',
        display: 'flex', flexDirection: 'column',
      }}
    >
      <div style={{
        position: 'relative', height: 200,
        backgroundImage: `url(${theme.img})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div style={{ position: 'absolute', top: 12, left: 12, width: 4, height: 28, background: theme.accent, borderRadius: 2 }} />
        {isSelected && (
          <div style={{
            position: 'absolute', top: 12, right: 12,
            width: 32, height: 32, borderRadius: 999,
            background: 'var(--surface-emphasis)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--elev-2)',
          }}>
            <Icon name="check" size={18} color="#fff" strokeWidth={3} />
          </div>
        )}
      </div>
      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.25 }}>{theme.title}</div>
        <div style={{ fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.7, minHeight: 48,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{theme.desc}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto', paddingTop: 4 }}>
          {theme.tags.map(t => <Chip key={t}>{t}</Chip>)}
        </div>
        <Button
          variant={isSelected ? 'emphasis' : 'secondary'}
          leading={<Icon name={isSelected ? 'check' : 'wand-2'} size={16} color={isSelected ? '#fff' : 'var(--icon-primary)'} />}
          style={{ width: '100%', marginTop: 4 }}
        >
          {isSelected ? '選択中' : 'この献立で作る'}
        </Button>
      </div>
    </div>
  );
};

const MainChooseCard = ({ main, isSelected, onClick }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        scrollSnapAlign: 'start',
        width: 280, flexShrink: 0,
        background: 'var(--bg-base)',
        border: `2px solid ${isSelected ? 'var(--surface-emphasis)' : 'var(--border-weak)'}`,
        borderRadius: 'var(--radius-l)',
        boxShadow: hover || isSelected ? 'var(--elev-2)' : 'var(--elev-1)',
        overflow: 'hidden', cursor: 'pointer',
        transition: 'box-shadow 0.15s, border-color 0.15s, transform 0.15s',
        transform: hover ? 'translateY(-2px)' : 'none',
        display: 'flex', flexDirection: 'column',
      }}
    >
      <div style={{
        position: 'relative', height: 220,
        backgroundImage: `url(${main.img})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div style={{ position: 'absolute', top: 12, left: 12 }}>
          <Pill variant="emphasis">主菜・{main.cat}</Pill>
        </div>
        {isSelected && (
          <div style={{
            position: 'absolute', top: 12, right: 12,
            width: 32, height: 32, borderRadius: 999,
            background: 'var(--surface-emphasis)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--elev-2)',
          }}>
            <Icon name="check" size={18} color="#fff" strokeWidth={3} />
          </div>
        )}
      </div>
      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.25 }}>{main.name}</div>
        <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--text-secondary)' }}>
          <span><span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, color: 'var(--text-primary)' }}>{main.kcal}</span> kcal</span>
          <span>塩分 <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, color: 'var(--text-primary)' }}>{main.salt}</span>g</span>
        </div>
        <Button
          variant={isSelected ? 'emphasis' : 'primary'}
          leading={<Icon name={isSelected ? 'check' : 'utensils'} size={16} color="#fff" />}
          style={{ width: '100%', marginTop: 'auto' }}
        >
          {isSelected ? '選択中' : 'この主菜で作る'}
        </Button>
      </div>
    </div>
  );
};

Object.assign(window, {
  THEMES, MAINS, SIDES, SOUPS, RICES,
  buildSet, sumNutri,
  SectionRail, ThemeChooseCard, MainChooseCard,
});
