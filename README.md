# 献立365 - 50代向け献立管理プロトタイプ（完全版）

## 📁 ファイル構成

### HTMLファイル（画面）
- `index.html` - トップページ（home.htmlへリダイレクト）
- `home.html` - ホーム画面
- `menu.html` - 月間献立カレンダー
- `recipe.html` - レシピから選ぶ
- `order.html` - 発注・買い物リスト
- `print.html` - **献立印刷画面**
- `settings.html` - 設定画面

### Reactコンポーネント（JSX）
- `components.jsx` - 共通UI コンポーネント
- `sidebar.jsx` - サイドバー（全ページで共通）
- `themes.jsx` - テーマ選択

#### 献立関連
- `app.jsx` - メイン献立アプリ
- `calendar.jsx` - カレンダーコンポーネント
- `print-app.jsx` - 献立印刷アプリ
- `print-data.jsx` - 5月献立データ（31日分）

#### レシピ関連
- `recipe-app.jsx` - レシピ選択アプリ
- `recipe-data.jsx` - レシピデータ
- `recipe-proposal.jsx` - レシピ提案

#### 発注関連
- `order-app.jsx` - 発注アプリ
- `order-data.jsx` - 発注データ

### スタイル
- `tokens.css` - デザインシステム（色・フォント・コンポーネント）

### リソース
- `*.jpg, *.png, *.webp` - 料理画像

---

## 🎯 修正内容（2026年5月）

### 1️⃣ 献立印刷画面（print.html）
- ✅ 1日表示 / 月間表示の切り替え
- ✅ 5月1日〜31日の献立（朝食・昼食・夕食・おやつ）
- ✅ PDFダウンロード・印刷対応
- ✅ レスポンシブデザイン

### 2️⃣ テーマ日マーカー
以下の7日に特別マーカーを表示：
- 5/3 憲法記念日 🚩
- 5/4 みどりの日 🍃
- 5/5 こどもの日 🚩
- 5/10 母の日 ❤️
- 5/13 初夏の食材 🍃
- 5/20 旬のたけのこ 🌱
- 5/28 減塩day 💧

### 3️⃣ 本日（5月13日）ハイライト
- ✅ カレンダーで「本日」バッジ表示
- ✅ 献立印刷画面でハイライト背景
- ✅ 選択日として自動設定

### 4️⃣ サイドバー統一
- ✅ メインメニュー: ホーム / 献立 / レシピ / 発注
- ✅ その他: 献立印刷 / 設定
- ✅ 全ページで一貫した動作
- ✅ クリック時のactive状態を正しく表示

### 5️⃣ ファイル名の英語化
- ✅ 日本語ファイル名を英語に統一（Vercel対応）
  - `月間献立.html` → `menu.html`
  - `発注.html` → `order.html`
  - `レシヒ_からえらふ_.html` → `recipe.html`

---

## 🚀 Vercelデプロイ手順

### ステップ1: GitHubにプッシュ
```bash
# このフォルダ全体をGitHubリポジトリにプッシュ
git add .
git commit -m "献立365 - 完全版（日本語ファイル名を英語に統一）"
git push origin main
```

### ステップ2: Vercelで再デプロイ
1. https://vercel.com/dashboard にアクセス
2. 既存プロジェクト `ns-proto-new` を開く
3. 自動的に再デプロイが始まる
4. 「Ready」になるまで待つ（1〜2分）

### ステップ3: 動作確認
```
https://ns-proto-new.vercel.app/
```

---

## ✅ 本番確認チェック

デプロイ後、以下を確認してください：

- [ ] `https://ns-proto-new.vercel.app/` を開く → home.html に自動リダイレクト
- [ ] サイドバーの「献立」をクリック → menu.html に遷移
- [ ] サイドバーの「献立印刷」をクリック → print.html に遷移
- [ ] サイドバーの「レシピ」をクリック → recipe.html に遷移
- [ ] サイドバーの「発注」をクリック → order.html に遷移
- [ ] サイドバーの「設定」をクリック → settings.html に遷移
- [ ] menu.html でカレンダーに5/13 が「本日」表示
- [ ] menu.html でテーマ日マーカーが表示
- [ ] print.html で1日表示/月間表示の切り替え可能
- [ ] print.html で5月全日の献立が表示される
- [ ] **404エラーが出ない**

---

## 🌐 アクセスURL

| 画面 | URL |
|------|-----|
| トップページ | `/` |
| ホーム | `/home.html` |
| 献立 | `/menu.html` |
| 献立印刷 | `/print.html` |
| レシピ | `/recipe.html` |
| 発注 | `/order.html` |
| 設定 | `/settings.html` |

---

## 💻 ローカル開発

```bash
# ローカルサーバー起動
python -m http.server 8000

# ブラウザで確認
# http://localhost:8000/
```

---

## 🔧 技術スタック

- **React** 18.3.1 (CDN)
- **Babel** Standalone 7.29.0 (CDN)
- **Lucide Icons** (CDN)
- **CSS** Custom Properties & Grid Layout
- **Vercel** ホスティング

---

## ⚠️ 重要な注意事項

### 日本語ファイル名について
- ❌ このZIPには日本語ファイル名が含まれていません
- ✅ すべてのHTMLファイルは英語名です
- ✅ Vercelで正常に動作します

### ファイル構成
- 全7つのHTML画面（home, menu, recipe, order, print, settings, index）
- 全12つのJSXコンポーネント
- 1つのCSSファイル（tokens.css）
- 画像リソース

---

## 🆘 トラブルシューティング

### 404エラーが表示される場合
1. `index.html` が存在するか確認
2. `home.html` へリダイレクトされているか確認
3. すべてのファイルが英語名か確認

### CSSが反映されない場合
→ `tokens.css` が同じディレクトリにあるか確認

### JavaScriptが実行されない場合
→ ブラウザコンソール(F12)でエラーを確認

---

© 2026 献立365 Prototype
