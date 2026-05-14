// レシピからえらぶ — 献立提案エリア（コア）

const { useState: useStateP } = React;

const SOURCE_LABELS = {
  omakase: { icon: 'sparkles', label: 'おまかせ生成', color: 'var(--surface-primary)' },
  theme:   { icon: 'bookmark', label: 'テーマから', color: 'var(--surface-emphasis)' },
  main:    { icon: 'utensils', label: '主菜から',  color: 'var(--surface-success)' },
};

const SLOT_META = {
  main: { label: '主菜', color: 'var(--surface-emphasis)', bg: 'var(--bg-emphasis)' },
  side: { label: '副菜', color: 'var(--surface-success)',  bg: 'var(--bg-success)' },
  soup: { label: '汁物', color: 'var(--surface-info)',     bg: 'var(--bg-info)' },
  rice: { label: '主食', color: 'var(--surface-caution)',  bg: 'var(--bg-caution)' },
};

const DishCard = ({ slot, dish, onChange }) => {
  const meta = SLOT_META[slot];
  return (
    <div style={{
      background: 'var(--bg-base)',
      border: '1px solid var(--border-weak)',
      borderRadius: 'var(--radius-l)',
      overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      boxShadow: 'var(--elev-1)',
    }}>
      <div style={{
        position: 'relative', height: 160,
        backgroundImage: `url(${dish.img})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div style={{ position: 'absolute', top: 12, left: 12,
          padding: '4px 10px', background: meta.color, color: '#fff',
          fontSize: 12, fontWeight: 700, borderRadius: 'var(--radius-full)',
        }}>{meta.label}</div>
      </div>
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.4, color: 'var(--text-primary)', minHeight: 44 }}>{dish.name}</div>
        <div style={{ display: 'flex', gap: 12, fontSize: 13, color: 'var(--text-secondary)' }}>
          <span><span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, color: 'var(--text-primary)' }}>{dish.kcal}</span> kcal</span>
          <span>塩 <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, color: 'var(--text-primary)' }}>{dish.salt}</span>g</span>
        </div>
        <Button variant="secondary" size="sm" onClick={onChange}
          leading={<Icon name="repeat" size={14} color="var(--icon-primary)" />}
          style={{ width: '100%', marginTop: 'auto' }}>変更する</Button>
      </div>
    </div>
  );
};

const NutriBar = ({ label, value, max, unit, ok }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 140 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
      <span style={{ color: 'var(--text-secondary)', fontWeight: 700 }}>{label}</span>
      <span style={{ color: 'var(--text-primary)', fontWeight: 700, fontFamily: 'var(--font-en)' }}>
        {value}<span style={{ fontFamily: 'var(--font-ja)', fontSize: 11, color: 'var(--text-tertiary)', marginLeft: 2 }}>{unit}</span>
        <span style={{ color: 'var(--text-tertiary)', fontWeight: 500, fontSize: 12 }}> / {max}{unit}</span>
      </span>
    </div>
    <div style={{ height: 8, background: 'var(--surface-disabled)', borderRadius: 999, overflow: 'hidden' }}>
      <div style={{
        width: `${Math.min(100, (value / max) * 100)}%`,
        height: '100%',
        background: ok ? 'var(--surface-success)' : 'var(--surface-caution)',
        transition: 'width 0.3s',
      }} />
    </div>
  </div>
);

const ProposalArea = ({ set, source, onChangeSlot, onRegen, onApply, applyDate, setApplyDate, applied }) => {
  const nutri = sumNutri(set);
  const src = SOURCE_LABELS[source];
  const dates = ['5/14 (木)', '5/15 (金)', '5/16 (土)', '5/17 (日)', '5/18 (月)'];

  return (
    <section style={{
      background: '#fff',
      border: '1px solid var(--border-weak)',
      borderRadius: 'var(--radius-l)',
      padding: 28,
      boxShadow: 'var(--elev-1)',
      marginBottom: 32,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 'var(--radius-basic)',
            background: src.color, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name={src.icon} size={22} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.04em' }}>{src.label}</div>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, margin: 0 }}>提案された献立（1食分）</h2>
          </div>
        </div>
        <Button variant="secondary" onClick={onRegen}
          leading={<Icon name="shuffle" size={16} color="var(--icon-primary)" />}>
          別の案を出す
        </Button>
      </div>

      {/* Dish grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 16,
        marginBottom: 24,
      }}>
        <DishCard slot="main" dish={set.main} onChange={() => onChangeSlot('main')} />
        <DishCard slot="side" dish={set.side} onChange={() => onChangeSlot('side')} />
        <DishCard slot="soup" dish={set.soup} onChange={() => onChangeSlot('soup')} />
        <DishCard slot="rice" dish={set.rice} onChange={() => onChangeSlot('rice')} />
      </div>

      {/* Nutrition summary */}
      <div style={{
        display: 'flex', gap: 24, padding: '16px 20px',
        background: 'var(--bg-container)',
        borderRadius: 'var(--radius-basic)',
        border: '1px solid var(--border-weak)',
        marginBottom: 24,
        flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', flexShrink: 0 }}>
          <Icon name="activity" size={18} color="var(--icon-primary)" />
          1食合計
        </div>
        <NutriBar label="エネルギー" value={nutri.kcal} max={650} unit="kcal" ok={nutri.kcal <= 650} />
        <NutriBar label="塩分相当量" value={nutri.salt} max={3.0} unit="g" ok={nutri.salt <= 3.0} />
      </div>

      {/* Apply to calendar */}
      <div style={{
        background: 'var(--bg-emphasis)',
        border: '1px solid #f0c4b8',
        borderRadius: 'var(--radius-basic)',
        padding: 20,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20,
        flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 240 }}>
          <Icon name="calendar-plus" size={22} color="var(--icon-emphasis)" />
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.4 }}>カレンダーに追加して使う</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>適用する日付と食事区分を選んで追加してください。</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <select value={applyDate} onChange={e => setApplyDate(e.target.value)} style={selectStyle}>
            {dates.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select defaultValue="夕食" style={selectStyle}>
            <option>朝食</option><option>昼食</option><option>夕食</option>
          </select>
          <Button variant="emphasis" onClick={onApply}
            leading={<Icon name={applied ? 'check' : 'plus'} size={18} color="#fff" />}>
            {applied ? '追加しました' : 'カレンダーに追加'}
          </Button>
        </div>
      </div>
    </section>
  );
};

const selectStyle = {
  height: 48,
  padding: '0 16px',
  border: '1px solid var(--border-weak)',
  borderRadius: 'var(--radius-basic)',
  background: 'var(--bg-base)',
  color: 'var(--text-primary)',
  fontFamily: 'var(--font-ja)',
  fontSize: 16,
  fontWeight: 500,
  cursor: 'pointer',
  minWidth: 120,
};

Object.assign(window, { ProposalArea });
