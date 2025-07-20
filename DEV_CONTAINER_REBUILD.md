# Dev Container 再構築手順

## Node.js機能追加のためのdev container再構築

### 変更内容
- `devcontainer.json`にNode.js 20機能を追加
- フロントエンド開発用ポート5173を追加

### 再構築手順

1. **VS Code Command Palette を開く**
   - `Ctrl+Shift+P` (Linux/Windows) または `Cmd+Shift+P` (Mac)

2. **Dev Container再構築コマンドを実行**
   ```
   Dev Containers: Rebuild Container
   ```
   または
   ```
   Dev Containers: Rebuild and Reopen in Container
   ```

3. **再構築完了後の確認**
   ```bash
   # Node.jsとnpmのバージョン確認
   node --version
   npm --version

   # 期待値: Node.js v20.x.x, npm 10.x.x
   ```

### 再構築後の次のステップ

```bash
# frontendディレクトリでReact TypeScriptプロジェクトを初期化
cd frontend
npm create vite@latest . -- --template react-ts
npm install

# 追加パッケージのインストール
npm install axios @types/axios
npm install -D @types/node

# 開発サーバー起動テスト
npm run dev
```

### ポート情報
- **Rails**: http://localhost:3000
- **React**: http://localhost:5173
- **PostgreSQL**: localhost:5432

---

**重要**: dev container再構築には数分かかる場合があります。
