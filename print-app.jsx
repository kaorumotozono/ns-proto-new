// 献立印刷画面 — React Component

const { useState } = React;

const PrintHeader = () => (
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
        <span>献立印刷</span>
      </div>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>献立印刷</h1>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Button variant="secondary" leading={<Icon name="download" size={18} color="var(--icon-primary)" />}>
        PDFダウンロード
      </Button>
      <Button variant="emphasis" leading={<Icon name="printer" size={18} color="#fff" />}>
        印刷する
      </Button>
    </div>
  </div>
);

const ViewToggle = ({ view, onChange }) => (
  <div style={{
    display: 'inline-flex',
    background: 'var(--bg-container)',
    border: '1px solid var(--border-weak)',
    borderRadius: 'var(--radius-basic)',
    padding: 4,
    gap: 4,
  }}>
    {[
      { id: 'day', label: '1日表示' },
      { id: 'month', label: '月間表示' }
    ].map(v => {
      const isActive = view === v.id;
      return (
        <button key={v.id} onClick={() => onChange(v.id)}
          style={{
            padding: '8px 16px',
            background: isActive ? 'var(--bg-base)' : 'transparent',
            border: 'none',
            borderRadius: 'var(--radius-s)',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            fontFamily: 'var(--font-ja)',
            fontSize: 14,
            fontWeight: isActive ? 700 : 500,
            cursor: 'pointer',
            transition: 'all 0.15s',
            boxShadow: isActive ? 'var(--elev-1)' : 'none',
          }}
        >
          {v.label}
        </button>
      );
    })}
  </div>
);

const MonthSelector = ({ year, month, onPrev, onNext }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <button onClick={onPrev} style={{
      width: 40, height: 40, borderRadius: 'var(--radius-basic)',
      background: 'var(--bg-base)', border: '1px solid var(--border-weak)',
      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon name="chevron-left" size={18} color="var(--icon-primary)" />
    </button>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
      <span style={{ fontFamily: 'var(--font-en)', fontSize: 14, color: 'var(--text-tertiary)', fontWeight: 500 }}>{year}</span>
      <span style={{ fontFamily: 'var(--font-en)', fontSize: 28, fontWeight: 700, color: 'var(--text-primary)' }}>{month}</span>
      <span style={{ fontSize: 16, color: 'var(--text-secondary)', fontWeight: 700 }}>月</span>
    </div>
    <button onClick={onNext} style={{
      width: 40, height: 40, borderRadius: 'var(--radius-basic)',
      background: 'var(--bg-base)', border: '1px solid var(--border-weak)',
      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon name="chevron-right" size={18} color="var(--icon-primary)" />
    </button>
  </div>
);

const MealCell = ({ items, isHighlighted }) => (
  <td style={{
    padding: '12px 16px',
    verticalAlign: 'top',
    borderRight: '1px solid var(--border-weak)',
    borderBottom: '1px solid var(--border-weak)',
    background: isHighlighted ? '#fffaf8' : 'var(--bg-base)',
    fontSize: 13,
    lineHeight: 1.7,
    color: 'var(--text-primary)',
  }}>
    {items && items.map((item, i) => (
      <div key={i} style={{ marginBottom: i < items.length - 1 ? 4 : 0 }}>
        {item}
      </div>
    ))}
  </td>
);

const MonthViewTable = ({ data, themeData, today }) => {
  const daysInMonth = Object.keys(data).length;
  const weeks = Math.ceil(daysInMonth / 7);
  
  return (
    <div style={{ overflowX: 'auto', marginTop: 20 }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        background: 'var(--bg-base)',
        border: '1px solid var(--border-weak)',
        borderRadius: 'var(--radius-l)',
        overflow: 'hidden',
      }}>
        <thead>
          <tr style={{ background: 'var(--bg-container)' }}>
            <th style={{
              padding: '14px 16px',
              textAlign: 'left',
              fontWeight: 700,
              fontSize: 14,
              color: 'var(--text-primary)',
              borderRight: '1px solid var(--border-weak)',
              borderBottom: '1px solid var(--border-weak)',
              minWidth: 100,
            }}>日付</th>
            <th style={{
              padding: '14px 16px',
              textAlign: 'left',
              fontWeight: 700,
              fontSize: 14,
              color: 'var(--text-primary)',
              borderRight: '1px solid var(--border-weak)',
              borderBottom: '1px solid var(--border-weak)',
              minWidth: 200,
            }}>朝食</th>
            <th style={{
              padding: '14px 16px',
              textAlign: 'left',
              fontWeight: 700,
              fontSize: 14,
              color: 'var(--text-primary)',
              borderRight: '1px solid var(--border-weak)',
              borderBottom: '1px solid var(--border-weak)',
              minWidth: 200,
            }}>昼食</th>
            <th style={{
              padding: '14px 16px',
              textAlign: 'left',
              fontWeight: 700,
              fontSize: 14,
              color: 'var(--text-primary)',
              borderRight: '1px solid var(--border-weak)',
              borderBottom: '1px solid var(--border-weak)',
              minWidth: 200,
            }}>夕食</th>
            <th style={{
              padding: '14px 16px',
              textAlign: 'left',
              fontWeight: 700,
              fontSize: 14,
              color: 'var(--text-primary)',
              borderBottom: '1px solid var(--border-weak)',
              minWidth: 150,
            }}>おやつ</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(data).map(day => {
            const dayNum = parseInt(day);
            const menu = data[day];
            const theme = themeData[dayNum];
            const isToday = dayNum === today;
            const date = new Date(2026, 4, dayNum); // 5月 (0-indexed)
            const dayOfWeek = ['日', '月', '火', '水', '木', '金', '土'][date.getDay()];
            
            return (
              <tr key={day}>
                <td style={{
                  padding: '12px 16px',
                  verticalAlign: 'top',
                  borderRight: '1px solid var(--border-weak)',
                  borderBottom: '1px solid var(--border-weak)',
                  background: isToday ? 'var(--bg-emphasis)' : 'var(--bg-base)',
                  position: 'relative',
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{
                        fontFamily: 'var(--font-en)',
                        fontSize: 20,
                        fontWeight: 700,
                        color: isToday ? 'var(--text-emphasis)' : 'var(--text-primary)',
                      }}>{dayNum}</span>
                      <span style={{
                        fontSize: 13,
                        color: 'var(--text-secondary)',
                        fontWeight: 500,
                      }}>({dayOfWeek})</span>
                    </div>
                    {theme && (
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '3px 8px',
                        background: theme.color + '20',
                        border: `1px solid ${theme.color}`,
                        borderRadius: 'var(--radius-full)',
                        fontSize: 10,
                        fontWeight: 700,
                        color: theme.color,
                        width: 'fit-content',
                      }}>
                        <Icon name={theme.icon} size={10} color={theme.color} />
                        <span>{theme.label}</span>
                      </div>
                    )}
                    {isToday && (
                      <div style={{
                        padding: '2px 8px',
                        background: 'var(--surface-emphasis)',
                        color: '#fff',
                        fontSize: 10,
                        fontWeight: 700,
                        borderRadius: 'var(--radius-full)',
                        width: 'fit-content',
                      }}>本日</div>
                    )}
                  </div>
                </td>
                <MealCell items={menu.朝食} isHighlighted={isToday} />
                <MealCell items={menu.昼食} isHighlighted={isToday} />
                <MealCell items={menu.夕食} isHighlighted={isToday} />
                <td style={{
                  padding: '12px 16px',
                  verticalAlign: 'top',
                  borderBottom: '1px solid var(--border-weak)',
                  background: isToday ? '#fffaf8' : 'var(--bg-base)',
                  fontSize: 13,
                  lineHeight: 1.7,
                  color: 'var(--text-primary)',
                }}>
                  {menu.おやつ && menu.おやつ.map((item, i) => (
                    <div key={i} style={{ marginBottom: i < menu.おやつ.length - 1 ? 4 : 0 }}>
                      {item}
                    </div>
                  ))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const DayViewCard = ({ day, menu, theme, isToday }) => {
  const date = new Date(2026, 4, day);
  const dayOfWeek = ['日', '月', '火', '水', '木', '金', '土'][date.getDay()];
  
  return (
    <div style={{
      background: 'var(--bg-base)',
      border: '2px solid ' + (isToday ? 'var(--surface-emphasis)' : 'var(--border-weak)'),
      borderRadius: 'var(--radius-l)',
      padding: 28,
      boxShadow: isToday ? 'var(--elev-2)' : 'var(--elev-1)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span style={{
            fontFamily: 'var(--font-en)',
            fontSize: 42,
            fontWeight: 700,
            color: isToday ? 'var(--text-emphasis)' : 'var(--text-primary)',
          }}>{day}</span>
          <span style={{ fontSize: 18, color: 'var(--text-secondary)', fontWeight: 700 }}>日 ({dayOfWeek})</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {theme && (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 14px',
              background: theme.color + '20',
              border: `1px solid ${theme.color}`,
              borderRadius: 'var(--radius-full)',
              fontSize: 13,
              fontWeight: 700,
              color: theme.color,
            }}>
              <Icon name={theme.icon} size={14} color={theme.color} />
              <span>{theme.label}</span>
            </div>
          )}
          {isToday && (
            <div style={{
              padding: '6px 14px',
              background: 'var(--surface-emphasis)',
              color: '#fff',
              fontSize: 13,
              fontWeight: 700,
              borderRadius: 'var(--radius-full)',
            }}>本日</div>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 20 }}>
        {[
          { key: '朝食', color: 'var(--surface-info)', icon: 'sunrise' },
          { key: '昼食', color: 'var(--surface-emphasis)', icon: 'sun' },
          { key: '夕食', color: 'var(--surface-success)', icon: 'moon' },
          { key: 'おやつ', color: 'var(--surface-warning)', icon: 'cookie' }
        ].map(meal => (
          <div key={meal.key} style={{
            background: 'var(--bg-container)',
            border: '1px solid var(--border-weak)',
            borderRadius: 'var(--radius-basic)',
            padding: 16,
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 12,
              paddingBottom: 10,
              borderBottom: '2px solid ' + meal.color,
            }}>
              <div style={{
                width: 28,
                height: 28,
                borderRadius: 'var(--radius-s)',
                background: meal.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Icon name={meal.icon} size={16} color="#fff" />
              </div>
              <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                {meal.key}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {menu[meal.key] && menu[meal.key].map((item, i) => (
                <div key={i} style={{
                  fontSize: 14,
                  color: 'var(--text-primary)',
                  lineHeight: 1.6,
                  paddingLeft: 12,
                  position: 'relative',
                }}>
                  <span style={{
                    position: 'absolute',
                    left: 0,
                    color: 'var(--text-tertiary)',
                  }}>•</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PrintApp = () => {
  const [view, setView] = useState('month');
  const [selectedDay, setSelectedDay] = useState(13); // 本日は5/13
  const TODAY = 13;

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: 'var(--bg-container)',
      fontFamily: 'var(--font-ja)',
      color: 'var(--text-primary)'
    }}>
      <KondateSidebar active="print" />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <PrintHeader />

        <div style={{ padding: '24px 32px 96px', maxWidth: 1440, width: '100%' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: 24,
            flexWrap: 'wrap',
          }}>
            <MonthSelector year={2026} month={5} onPrev={() => {}} onNext={() => {}} />
            <ViewToggle view={view} onChange={setView} />
          </div>

          {view === 'month' ? (
            <MonthViewTable 
              data={MENU_DATA_MAY_2026}
              themeData={THEME_DAYS_MAY}
              today={TODAY}
            />
          ) : (
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 20,
              }}>
                <button
                  onClick={() => setSelectedDay(Math.max(1, selectedDay - 1))}
                  disabled={selectedDay === 1}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 'var(--radius-basic)',
                    background: 'var(--bg-base)',
                    border: '1px solid var(--border-weak)',
                    cursor: selectedDay === 1 ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: selectedDay === 1 ? 0.4 : 1,
                  }}
                >
                  <Icon name="chevron-left" size={18} color="var(--icon-primary)" />
                </button>
                <button
                  onClick={() => setSelectedDay(Math.min(31, selectedDay + 1))}
                  disabled={selectedDay === 31}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 'var(--radius-basic)',
                    background: 'var(--bg-base)',
                    border: '1px solid var(--border-weak)',
                    cursor: selectedDay === 31 ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: selectedDay === 31 ? 0.4 : 1,
                  }}
                >
                  <Icon name="chevron-right" size={18} color="var(--icon-primary)" />
                </button>
                <span style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}>
                  日付を選択して表示
                </span>
              </div>
              <DayViewCard
                day={selectedDay}
                menu={MENU_DATA_MAY_2026[selectedDay]}
                theme={THEME_DAYS_MAY[selectedDay]}
                isToday={selectedDay === TODAY}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<PrintApp />);
