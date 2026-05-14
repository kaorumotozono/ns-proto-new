// 発注画面 — メイン

const { useState: useS } = React;

const fmt = (n) => '¥' + n.toLocaleString('ja-JP');

const StockPill = ({ icon, label, count, color, bg }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 8,
    padding: '8px 14px',
    background: bg, borderRadius: 999,
    border: `1px solid ${color}33`,
  }}>
    <span style={{ width: 10, height: 10, borderRadius: 999, background: color }} />
    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{label}</span>
    <span style={{ fontFamily: 'var(--font-en)', fontSize: 18, fontWeight: 700, color: color }}>{count}</span>
  </div>
);

const TopBar = ({ totalPrice, onOrder }) => (
  <div style={{
    background: 'var(--bg-base)',
    border: '1px solid var(--border-weak)',
    borderRadius: 'var(--radius-l)',
    padding: 24,
    marginBottom: 24,
    boxShadow: 'var(--elev-1)',
  }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1, minWidth: 320 }}>
        {/* Period picker */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 12,
            height: 48, padding: '0 16px',
            background: 'var(--bg-base)',
            border: '1px solid var(--border-weak)',
            borderRadius: 'var(--radius-basic)',
            cursor: 'pointer',
          }}>
            <Icon name="calendar-range" size={20} color="var(--icon-primary)" />
            <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-en)', whiteSpace: 'nowrap' }}>2026/4/25 〜 2026/5/1</span>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '2px 10px', background: 'var(--bg-container)', borderRadius: 999, whiteSpace: 'nowrap' }}>7日間</span>
            <Icon name="chevron-down" size={18} color="var(--icon-secondary)" />
          </div>
        </div>
        {/* Stock summary pills */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <StockPill label="在庫充足" count={28} color="var(--surface-success)" bg="var(--bg-success)" />
          <StockPill label="不足" count={5} color="var(--surface-caution)" bg="var(--bg-caution)" />
          <StockPill label="切れ" count={2} color="var(--surface-emphasis)" bg="var(--bg-emphasis)" />
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="info" size={16} color="var(--icon-info)" />
          献立から必要食材を自動集計し、日本食研製品とその他食材に分類しています。
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12, minWidth: 240 }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 700 }}>合計金額（税込）</div>
          <div style={{ fontFamily: 'var(--font-en)', fontSize: 32, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>{fmt(totalPrice)}</div>
        </div>
        <Button variant="emphasis" size="lg" onClick={onOrder}
          leading={<Icon name="package-check" size={20} color="#fff" />}>
          ワンクリック発注
        </Button>
      </div>
    </div>
  </div>
);

const ShokkenRow = ({ p, checked, onToggle, onOpen }) => {
  const short = Math.max(0, p.needQty - p.stockQty);
  const hasShortage = short > 0;
  const sub = p.casePrice && p.needQty >= p.caseMin ? p.casePriceTax * p.needQty : p.unitPriceTax * p.needQty;

  return (
    <div onClick={onOpen} style={{
      display: 'grid',
      gridTemplateColumns: '36px 56px minmax(0, 1fr) 80px 70px 70px 110px 110px 36px',
      alignItems: 'center',
      gap: 10,
      padding: '14px 16px',
      background: hasShortage ? 'var(--bg-caution)' : 'var(--bg-base)',
      borderTop: '1px solid var(--border-weak)',
      cursor: 'pointer',
      transition: 'background 0.15s',
    }}
    onMouseEnter={e => { if (!hasShortage) e.currentTarget.style.background = 'var(--bg-container)'; }}
    onMouseLeave={e => { if (!hasShortage) e.currentTarget.style.background = 'var(--bg-base)'; }}
    >
      <input type="checkbox" checked={checked} onChange={onToggle} onClick={e => e.stopPropagation()}
        style={{ width: 20, height: 20, cursor: 'pointer', accentColor: 'var(--surface-emphasis)' }} />
      <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-basic)', overflow: 'hidden',
        backgroundImage: `url(${p.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
        border: '1px solid var(--border-weak)' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          {hasShortage && <Icon name="alert-triangle" size={16} color="var(--icon-caution)" />}
          <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>{p.name}</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, minWidth: 0 }}>
          {p.tags.map(t => <Chip key={t}>{t}</Chip>)}
        </div>
      </div>
      <div style={{ fontSize: 14, color: 'var(--text-primary)' }}>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 700 }}>必要</div>
        <div style={{ fontWeight: 700, fontFamily: 'var(--font-en)' }}>{p.needQty}<span style={{ fontFamily: 'var(--font-ja)', fontSize: 12 }}>袋</span></div>
      </div>
      <div style={{ fontSize: 14 }}>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 700 }}>在庫</div>
        <div style={{ fontWeight: 500, fontFamily: 'var(--font-en)', color: 'var(--text-primary)' }}>{p.stockQty}<span style={{ fontFamily: 'var(--font-ja)', fontSize: 12 }}>袋</span></div>
      </div>
      <div style={{ fontSize: 14 }}>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 700 }}>不足</div>
        <div style={{ fontWeight: 700, fontFamily: 'var(--font-en)', color: hasShortage ? 'var(--text-emphasis)' : 'var(--text-tertiary)' }}>
          {short}<span style={{ fontFamily: 'var(--font-ja)', fontSize: 12 }}>袋</span>
        </div>
      </div>
      <div style={{ fontSize: 13, lineHeight: 1.4 }}>
        <div style={{ fontFamily: 'var(--font-en)', fontWeight: 700, color: 'var(--text-primary)' }}>{fmt(p.unitPriceTax)}</div>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>税抜 {fmt(p.unitPrice)}</div>
        {p.casePrice && (
          <div style={{ marginTop: 2, display: 'inline-block', padding: '1px 6px', background: 'var(--bg-info)', color: 'var(--text-info)', fontSize: 10, fontWeight: 700, borderRadius: 4 }}>
            {p.caseMin}袋〜 {fmt(p.casePriceTax)}
          </div>
        )}
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 700 }}>小計（税込）</div>
        <div style={{ fontSize: 17, fontWeight: 700, fontFamily: 'var(--font-en)', color: 'var(--text-primary)' }}>{fmt(sub)}</div>
      </div>
      <button onClick={e => { e.stopPropagation(); onOpen(); }}
        title="使用レシピを見る"
        style={{
          width: 36, height: 36, borderRadius: 'var(--radius-basic)',
          background: 'transparent', border: '1px solid var(--border-weak)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
        <Icon name="clipboard-list" size={16} color="var(--icon-primary)" />
      </button>
    </div>
  );
};

const ShokkenSection = ({ checked, setChecked, onOpen, total, shortCount }) => (
  <section style={{ marginBottom: 32 }}>
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
      padding: '20px 24px',
      background: 'var(--bg-emphasis)',
      border: '1px solid #f0c4b8',
      borderRadius: 'var(--radius-l) var(--radius-l) 0 0',
      flexWrap: 'wrap',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 'var(--radius-basic)',
          background: 'var(--surface-emphasis)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="utensils-crossed" size={22} color="#fff" />
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-emphasis)', letterSpacing: '0.06em' }}>SECTION 1</div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, margin: 0 }}>日本食研 製品</h2>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 16 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-tertiary)' }}>品目数</div>
            <div style={{ fontFamily: 'var(--font-en)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{SHOKKEN_PRODUCTS.length}<span style={{ fontFamily: 'var(--font-ja)', fontSize: 13 }}>品</span></div>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-tertiary)' }}>合計（税込）</div>
            <div style={{ fontFamily: 'var(--font-en)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{fmt(total)}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-tertiary)' }}>不足</div>
            <div style={{ fontFamily: 'var(--font-en)', fontSize: 18, fontWeight: 700, color: 'var(--text-emphasis)' }}>{shortCount}<span style={{ fontFamily: 'var(--font-ja)', fontSize: 13 }}>件</span></div>
          </div>
        </div>
        <Button variant="emphasis" leading={<Icon name="package" size={18} color="#fff" />}>
          このセクションを発注
        </Button>
      </div>
    </div>

    {/* Header row */}
    <div style={{
      display: 'grid',
      gridTemplateColumns: '36px 56px minmax(0, 1fr) 80px 70px 70px 110px 110px 36px',
      gap: 10,
      padding: '12px 16px',
      background: 'var(--bg-container)',
      borderLeft: '1px solid var(--border-weak)',
      borderRight: '1px solid var(--border-weak)',
      fontSize: 12, fontWeight: 700, color: 'var(--text-tertiary)', letterSpacing: '0.04em',
    }}>
      <div></div>
      <div></div>
      <div>商品名</div>
      <div>必要量</div>
      <div>在庫</div>
      <div>不足</div>
      <div>単価</div>
      <div style={{ textAlign: 'right' }}>小計</div>
      <div></div>
    </div>

    <div style={{
      background: 'var(--bg-base)',
      borderLeft: '1px solid var(--border-weak)',
      borderRight: '1px solid var(--border-weak)',
      borderBottom: '1px solid var(--border-weak)',
      borderRadius: '0 0 var(--radius-l) var(--radius-l)',
      overflow: 'hidden',
    }}>
      {SHOKKEN_PRODUCTS.map(p => (
        <ShokkenRow key={p.id} p={p}
          checked={checked.has(p.id)}
          onToggle={() => {
            const n = new Set(checked);
            n.has(p.id) ? n.delete(p.id) : n.add(p.id);
            setChecked(n);
          }}
          onOpen={() => onOpen(p)}
        />
      ))}
    </div>
  </section>
);

const OtherGroup = ({ group }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '12px 20px',
      background: group.bg,
      borderLeft: `4px solid ${group.color}`,
      borderRadius: 'var(--radius-basic) var(--radius-basic) 0 0',
    }}>
      <Icon name={group.icon} size={18} color={group.color} />
      <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{group.label}</span>
      <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>（{group.items.length}品）</span>
    </div>
    <div style={{
      background: 'var(--bg-base)',
      border: '1px solid var(--border-weak)',
      borderTop: 'none',
      borderRadius: '0 0 var(--radius-basic) var(--radius-basic)',
    }}>
      {group.items.map((it, i) => (
        <div key={i} style={{
          display: 'grid',
          gridTemplateColumns: '40px 1fr 100px 100px 100px 110px 110px',
          alignItems: 'center', gap: 12,
          padding: '12px 16px',
          background: it.alert ? 'var(--bg-caution)' : 'transparent',
          borderTop: i > 0 ? '1px solid var(--border-weak)' : 'none',
        }}>
          <input type="checkbox" defaultChecked={it.alert}
            style={{ width: 20, height: 20, cursor: 'pointer', accentColor: 'var(--surface-emphasis)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {it.alert && <Icon name="alert-triangle" size={14} color="var(--icon-caution)" />}
            <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{it.name}</span>
          </div>
          <div style={{ fontSize: 13 }}><span style={{ color: 'var(--text-tertiary)' }}>必要 </span><span style={{ fontFamily: 'var(--font-en)', fontWeight: 700 }}>{it.need}</span></div>
          <div style={{ fontSize: 13 }}><span style={{ color: 'var(--text-tertiary)' }}>在庫 </span><span style={{ fontFamily: 'var(--font-en)', fontWeight: 700 }}>{it.stock}</span></div>
          <div style={{ fontSize: 13 }}>
            <span style={{ color: 'var(--text-tertiary)' }}>不足 </span>
            <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, color: it.alert ? 'var(--text-emphasis)' : 'var(--text-tertiary)' }}>{it.short || '0'}</span>
          </div>
          <div style={{ fontSize: 14, fontFamily: 'var(--font-en)', fontWeight: 500, color: 'var(--text-secondary)' }}>{fmt(it.price)}/単位</div>
          <div style={{ textAlign: 'right', fontSize: 16, fontFamily: 'var(--font-en)', fontWeight: 700, color: 'var(--text-primary)' }}>
            {it.sub ? fmt(it.sub) : '—'}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const OtherSection = () => {
  const totalShort = OTHER_GROUPS.reduce((a, g) => a + g.items.filter(i => i.alert).length, 0);
  return (
    <section>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
        padding: '20px 24px',
        background: 'var(--bg-base)',
        border: '1px solid var(--border-weak)',
        borderRadius: 'var(--radius-l)',
        marginBottom: 24,
        flexWrap: 'wrap',
        rowGap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 'var(--radius-basic)',
            background: 'var(--surface-success)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Icon name="shopping-basket" size={22} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-success)', letterSpacing: '0.06em' }}>SECTION 2</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, margin: 0 }}>その他食材</h2>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-tertiary)' }}>品目数</div>
              <div style={{ fontFamily: 'var(--font-en)', fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{OTHER_GROUPS.reduce((a,g) => a + g.items.length, 0)}<span style={{ fontFamily: 'var(--font-ja)', fontSize: 13 }}>品</span></div>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-tertiary)' }}>不足</div>
              <div style={{ fontFamily: 'var(--font-en)', fontSize: 18, fontWeight: 700, color: 'var(--text-emphasis)' }}>{totalShort}<span style={{ fontFamily: 'var(--font-ja)', fontSize: 13 }}>件</span></div>
            </div>
          </div>
          <Button variant="primary" leading={<Icon name="file-text" size={18} color="#fff" />}>
            買い物リストを出力
          </Button>
        </div>
      </div>
      {OTHER_GROUPS.map(g => <OtherGroup key={g.id} group={g} />)}
    </section>
  );
};

const DetailDrawer = ({ product, onClose }) => {
  if (!product) return null;
  return (
    <>
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, background: 'var(--bg-scrim)', zIndex: 100,
        animation: 'fade 0.2s',
      }} />
      <aside style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: 520, maxWidth: '100vw',
        background: 'var(--bg-base)', zIndex: 101,
        boxShadow: 'var(--elev-5)',
        display: 'flex', flexDirection: 'column',
        animation: 'slideIn 0.25s ease-out',
      }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-weak)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Pill variant="emphasis">日本食研</Pill>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 700 }}>商品詳細</span>
          </div>
          <button onClick={onClose} style={{
            width: 40, height: 40, borderRadius: 'var(--radius-basic)',
            background: 'transparent', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="x" size={22} color="var(--icon-primary)" />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
          <div style={{
            width: '100%', height: 280, borderRadius: 'var(--radius-l)',
            backgroundImage: `url(${product.bigImg})`, backgroundSize: 'cover', backgroundPosition: 'center',
            marginBottom: 20,
          }} />

          <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.4, margin: 0, marginBottom: 16 }}>{product.name}</h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
            {product.tags.map(t => <Chip key={t}>{t}</Chip>)}
          </div>

          {/* Price block */}
          <div style={{
            background: 'var(--bg-container)',
            border: '1px solid var(--border-weak)',
            borderRadius: 'var(--radius-basic)',
            padding: 20, marginBottom: 20,
          }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-tertiary)', marginBottom: 4, letterSpacing: '0.04em' }}>標準単価</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: product.casePrice ? 16 : 0 }}>
              <span style={{ fontFamily: 'var(--font-en)', fontSize: 28, fontWeight: 700, color: 'var(--text-primary)' }}>{fmt(product.unitPriceTax)}</span>
              <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>税抜 {fmt(product.unitPrice)}</span>
            </div>
            {product.casePrice && (
              <div style={{ borderTop: '1px solid var(--border-weak)', paddingTop: 12 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px', background: 'var(--bg-info)', color: 'var(--text-info)', fontSize: 12, fontWeight: 700, borderRadius: 999, marginBottom: 8 }}>
                  <Icon name="tag" size={12} color="var(--text-info)" />
                  ケース割引
                </div>
                <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  <span style={{ fontFamily: 'var(--font-en)', fontWeight: 700, color: 'var(--text-primary)' }}>{product.caseMin}袋以上</span>のご注文で
                  <span style={{ fontFamily: 'var(--font-en)', fontSize: 18, fontWeight: 700, color: 'var(--text-success)', margin: '0 6px' }}>{fmt(product.casePriceTax)}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>税抜 {fmt(product.casePrice)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Specs */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
            <div style={specBoxStyle}>
              <div style={specLabelStyle}>入数</div>
              <div style={specValStyle}>{product.pack}</div>
            </div>
            <div style={specBoxStyle}>
              <div style={specLabelStyle}>保存区分</div>
              <div style={specValStyle}>{product.storage}</div>
            </div>
            <div style={specBoxStyle}>
              <div style={specLabelStyle}>必要量</div>
              <div style={specValStyle}><span style={{ fontFamily: 'var(--font-en)' }}>{product.needQty}</span> 袋</div>
            </div>
            <div style={specBoxStyle}>
              <div style={specLabelStyle}>現在在庫</div>
              <div style={specValStyle}><span style={{ fontFamily: 'var(--font-en)' }}>{product.stockQty}</span> 袋</div>
            </div>
          </div>

          {/* Used in */}
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', margin: 0, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon name="link" size={18} color="var(--icon-primary)" />
              使用されている献立
              <span style={{ fontSize: 13, color: 'var(--text-tertiary)', fontWeight: 500 }}>（{product.usedIn.length}件）</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {product.usedIn.map((u, i) => (
                <div key={i} style={{
                  padding: '12px 16px',
                  background: 'var(--bg-base)',
                  border: '1px solid var(--border-weak)',
                  borderRadius: 'var(--radius-basic)',
                  fontSize: 14, fontWeight: 500, color: 'var(--text-primary)',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <Icon name="calendar-check" size={16} color="var(--icon-primary)" />
                  {u}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: 20, borderTop: '1px solid var(--border-weak)', display: 'flex', gap: 12 }}>
          <Button variant="secondary" onClick={onClose} style={{ flex: 1 }}>閉じる</Button>
          <Button variant="emphasis" leading={<Icon name="package" size={18} color="#fff" />} style={{ flex: 2 }}>この商品を発注</Button>
        </div>
      </aside>
    </>
  );
};

const specBoxStyle = {
  padding: '14px 16px',
  background: 'var(--bg-container)',
  border: '1px solid var(--border-weak)',
  borderRadius: 'var(--radius-basic)',
};
const specLabelStyle = { fontSize: 12, fontWeight: 700, color: 'var(--text-tertiary)', marginBottom: 6, letterSpacing: '0.04em' };
const specValStyle = { fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' };

const OrderApp = () => {
  const [checked, setChecked] = useS(new Set(['karaage', 'scramble']));
  const [openProduct, setOpenProduct] = useS(null);

  const shokkenTotal = SHOKKEN_PRODUCTS.reduce((a, p) => {
    const price = p.casePrice && p.needQty >= p.caseMin ? p.casePriceTax : p.unitPriceTax;
    return a + price * p.needQty;
  }, 0);
  const shokkenShort = SHOKKEN_PRODUCTS.filter(p => p.needQty > p.stockQty).length;
  const otherTotal = OTHER_GROUPS.reduce((a, g) => a + g.items.reduce((aa, i) => aa + (i.sub || 0), 0), 0);
  const total = shokkenTotal + otherTotal;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-container)', fontFamily: 'var(--font-ja)', color: 'var(--text-primary)' }}
         data-screen-label="03 発注">
      <KondateSidebar active="order" />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '24px 32px',
          background: 'var(--bg-base)',
          borderBottom: '1px solid var(--border-weak)',
          gap: 16, flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-tertiary)' }}>
              <span>発注</span>
              <Icon name="chevron-right" size={13} color="var(--icon-secondary)" />
              <span>発注リスト</span>
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2, margin: 0 }}>発注・買い物リスト</h1>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <Button variant="secondary" leading={<Icon name="history" size={18} color="var(--icon-primary)" />}>履歴</Button>
            <Button variant="secondary" leading={<Icon name="download" size={18} color="var(--icon-primary)" />}>CSV出力</Button>
          </div>
        </div>

        <div style={{ padding: '24px 32px 96px', maxWidth: 1440, width: '100%' }}>
          <TopBar totalPrice={total} onOrder={() => alert('発注を確定します')} />

          <ShokkenSection
            checked={checked}
            setChecked={setChecked}
            onOpen={setOpenProduct}
            total={shokkenTotal}
            shortCount={shokkenShort}
          />

          <OtherSection />
        </div>
      </main>

      <button title="営業相談チャット" style={{
        position: 'fixed', right: 24, bottom: 24,
        width: 56, height: 56, borderRadius: 999,
        background: 'var(--surface-primary)', border: 'none',
        boxShadow: 'var(--elev-3)', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50,
      }}>
        <Icon name="message-circle" size={24} color="#fff" />
      </button>

      <DetailDrawer product={openProduct} onClose={() => setOpenProduct(null)} />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<OrderApp />);
