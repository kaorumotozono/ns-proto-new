// 献立365 — Calendar component (month grid w/ text-only meal names)

const MAIN_DISHES = [
  '鯖の味噌煮', '鶏の照り焼き', '豚の生姜焼き', 'ハンバーグ',
  '白身魚のフライ', '鮭の塩焼き', '肉じゃが', 'チキン南蛮',
  '鶏の唐揚げ', '麻婆豆腐', 'ぶり大根', '酢豚',
  '魚の煮付け', '豚カツ', '鶏つくね', 'カレイの煮付け',
];
const SIDE_DISHES = [
  'ほうれん草胡麻和え', 'ひじきの煮物', '切干大根', 'きんぴらごぼう',
  '春雨サラダ', '野菜の炊き合わせ', '青菜のおひたし', 'なます',
];
const RICE_DISHES = ['白米', '十穀米', '炊き込みご飯', '梅おにぎり', 'わかめご飯'];
const SOUP_DISHES = ['味噌汁', 'すまし汁', '豚汁', 'けんちん汁', 'コンソメスープ'];

const pick = (arr, seed) => arr[seed % arr.length];

const buildMonth = () => {
  const cells = [];
  for (let d = 26; d <= 30; d++) cells.push({ day: d, month: 'prev' });
  for (let d = 1; d <= 31; d++) cells.push({ day: d, month: 'curr' });
  while (cells.length < 42) cells.push({ day: cells.length - 35, month: 'next' });
  return cells;
};

const THEME_DAYS = {
  3: { label: '憲法記念日', icon: 'flag' },
  4: { label: 'みどりの日', icon: 'leaf' },
  5: { label: 'こどもの日', icon: 'flag' },
  10: { label: '母の日', icon: 'heart' },
  13: { label: '初夏の食材', icon: 'leaf' },
  20: { label: '旬のたけのこ', icon: 'sprout' },
  28: { label: '減塩day', icon: 'droplets' },
};

// Generate menu names for one day
const genMenu = (day) => {
  const seed = day;
  return {
    朝: `${pick(RICE_DISHES, seed)}・${pick(SOUP_DISHES, seed + 1)}`,
    昼: `${pick(MAIN_DISHES, seed + 2)}`,
    夕: `${pick(MAIN_DISHES, seed + 5)}`,
  };
};

const MEAL_COLORS = {
  朝: 'var(--surface-info)',
  昼: 'var(--surface-emphasis)',
  夕: 'var(--surface-success)',
};

const MealLine = ({ label, name }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, fontSize: 13, lineHeight: 1.5, fontFamily: 'var(--font-ja)' }}>
    <span style={{
      flexShrink: 0,
      fontSize: 11,
      fontWeight: 700,
      color: '#fff',
      background: MEAL_COLORS[label],
      borderRadius: 'var(--radius-s)',
      padding: '2px 6px',
      lineHeight: 1.2,
      minWidth: 24,
      textAlign: 'center',
    }}>{label}</span>
    <span style={{
      color: 'var(--text-primary)',
      fontWeight: 500,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      flex: 1,
      minWidth: 0,
    }}>{name}</span>
  </div>
);

const DayCell = ({ cell, isToday, themeDay, menu, isSelected, onClick }) => {
  const isOther = cell.month !== 'curr';
  const dayOfWeek = cell.dow;
  const dateColor = isOther ? 'var(--text-tertiary)'
    : dayOfWeek === 0 ? 'var(--text-emphasis)'
    : dayOfWeek === 6 ? 'var(--text-info)'
    : 'var(--text-primary)';

  return (
    <button onClick={onClick} style={{
      position: 'relative',
      background: isToday ? 'var(--bg-emphasis)' : (isSelected ? '#fff8f6' : 'var(--bg-base)'),
      border: 'none',
      borderTop: '1px solid var(--border-weak)',
      borderLeft: '1px solid var(--border-weak)',
      padding: '10px 12px 12px',
      minHeight: 132,
      cursor: isOther ? 'default' : 'pointer',
      textAlign: 'left',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      opacity: isOther ? 0.4 : 1,
      transition: 'background 0.15s',
      fontFamily: 'inherit',
      outline: isToday ? '2px solid var(--surface-emphasis)' : 'none',
      outlineOffset: -2,
      zIndex: isToday ? 2 : 1,
    }}
    onMouseEnter={e => { if (!isOther && !isToday) e.currentTarget.style.background = 'var(--bg-container)'; }}
    onMouseLeave={e => { if (!isOther && !isToday) e.currentTarget.style.background = isSelected ? '#fff8f6' : 'var(--bg-base)'; }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
        <span style={{
          fontFamily: 'var(--font-en)',
          fontSize: 18,
          fontWeight: isToday ? 700 : 600,
          color: isToday ? 'var(--text-emphasis)' : dateColor,
          lineHeight: 1,
        }}>{cell.day}</span>
        {themeDay && !isOther && (
          <div title={themeDay.label} style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            padding: '3px 8px',
            background: 'var(--bg-emphasis)',
            border: '1px solid #f0c4b8',
            borderRadius: 'var(--radius-full)',
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--text-emphasis)',
            maxWidth: '100%',
            overflow: 'hidden',
          }}>
            <Icon name={themeDay.icon} size={11} color="var(--icon-emphasis)" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{themeDay.label}</span>
          </div>
        )}
      </div>
      {!isOther && menu && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 2 }}>
          <MealLine label="朝" name={menu.朝} />
          <MealLine label="昼" name={menu.昼} />
          <MealLine label="夕" name={menu.夕} />
        </div>
      )}
      {isToday && (
        <div style={{
          position: 'absolute', top: 8, right: 8,
          padding: '2px 8px',
          background: 'var(--surface-emphasis)',
          color: '#fff',
          fontSize: 10, fontWeight: 700,
          borderRadius: 'var(--radius-full)',
          letterSpacing: '0.04em',
        }}>本日</div>
      )}
    </button>
  );
};

const MonthCalendar = ({ selectedDay, onSelectDay }) => {
  const cells = React.useMemo(() => {
    const c = buildMonth();
    return c.map((cell, i) => ({ ...cell, dow: i % 7 }));
  }, []);
  const dows = ['日', '月', '火', '水', '木', '金', '土'];
  const TODAY = 13;

  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid var(--border-weak)',
      borderRadius: 'var(--radius-l)',
      boxShadow: 'var(--elev-1)',
      overflow: 'hidden',
    }}>
      {/* Day-of-week header */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', background: 'var(--bg-container)' }}>
        {dows.map((d, i) => (
          <div key={d} style={{
            padding: '14px 16px',
            fontSize: 14,
            fontWeight: 700,
            textAlign: 'left',
            color: i === 0 ? 'var(--text-emphasis)' : i === 6 ? 'var(--text-info)' : 'var(--text-secondary)',
            borderRight: i < 6 ? '1px solid var(--border-weak)' : 'none',
            borderBottom: '1px solid var(--border-weak)',
            letterSpacing: '0.04em',
            fontFamily: 'var(--font-ja)',
          }}>{d}</div>
        ))}
      </div>
      {/* Cells */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', borderRight: '1px solid var(--border-weak)', borderBottom: '1px solid var(--border-weak)' }}>
        {cells.map((cell, i) => {
          const isCurr = cell.month === 'curr';
          const isToday = isCurr && cell.day === TODAY;
          const themeDay = isCurr ? THEME_DAYS[cell.day] : null;
          const menu = isCurr ? genMenu(cell.day) : null;
          const isSelected = isCurr && selectedDay === cell.day;
          return (
            <DayCell key={i}
              cell={cell}
              isToday={isToday}
              isSelected={isSelected}
              themeDay={themeDay}
              menu={menu}
              onClick={() => isCurr && onSelectDay(cell.day)}
            />
          );
        })}
      </div>
    </div>
  );
};

Object.assign(window, { MonthCalendar });
