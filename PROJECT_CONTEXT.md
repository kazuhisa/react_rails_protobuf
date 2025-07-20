# React Rails Protobuf Project Context

## プロジェクト概要
- **作成日**: 2025年7月20日
- **プロジェクト名**: React Rails Protobuf
- **技術スタック**: Rails 7 + React + Protocol Buffers
- **認証システム**: Devise

## 現在の実装状況

### ✅ 完了済み
1. **Rails アプリケーション基盤**
   - Rails 7 アプリケーションのセットアップ
   - 基本的なMVC構造

2. **認証システム (Devise)**
   - Deviseの導入・設定完了
   - ユーザーモデルの作成
   - ログイン/ログアウト/サインアップ機能
   - 認証機能の動作確認済み

3. **基本的なUI**
   - ホームページ (`app/views/home/index.html.erb`)
   - 認証状態に応じた表示切り替え
   - 基本的なナビゲーションリンク

### 🏗️ 設定済みだが未実装
- React統合（JavaScript設定は存在）
- Protocol Buffers統合

## プロジェクト構造

### 重要なファイル
```
app/
├── controllers/
│   ├── application_controller.rb
│   └── home_controller.rb
├── models/
│   ├── application_record.rb
│   └── user.rb (Devise)
├── views/
│   ├── home/
│   │   └── index.html.erb
│   └── layouts/
│       └── application.html.erb
└── javascript/
    ├── application.js
    └── controllers/

config/
├── routes.rb
├── database.yml
└── initializers/
    └── devise.rb

db/
└── migrate/
    └── 20250720041119_devise_create_users.rb
```

### ルーティング設定
```ruby
# config/routes.rb
Rails.application.routes.draw do
  devise_for :users
  root "home#index"
  get "home/index"
  get "up" => "rails/health#show", as: :rails_health_check
end
```

### データベース
- **開発環境**: SQLite
- **Deviseユーザーテーブル**: 作成済み、マイグレーション実行済み

## 開発環境

### Dev Container設定
- **OS**: Debian GNU/Linux 12 (bookworm)
- **利用可能ツール**: Git, Docker CLI, GitHub CLI, 各種Unix tools

### サーバー情報
- **Webサーバー**: Puma
- **ポート**: 3000
- **起動コマンド**: `bin/rails server`

### VS Code タスク
```json
{
  "label": "Start Rails Server",
  "type": "shell",
  "command": "bin/rails server",
  "group": "build",
  "isBackground": true
}
```

## 次のステップ候補

### 🎯 React統合
- [ ] React コンポーネントの追加
- [ ] Stimulus + React の統合
- [ ] フロントエンド状態管理

### 🔄 Protocol Buffers統合
- [ ] .proto ファイルの定義
- [ ] Ruby用protobuf生成
- [ ] JavaScript用protobuf生成
- [ ] API通信でのprotobuf使用

### 🚀 機能拡張
- [ ] ユーザープロフィール管理
- [ ] APIエンドポイントの作成
- [ ] リアルタイム機能（Action Cable）
- [ ] テストの追加

### 🎨 UI/UX改善
- [ ] スタイリング（CSS/SCSS）
- [ ] レスポンシブデザイン
- [ ] ユーザビリティ向上

## 動作確認済み機能

### ✅ 認証機能
- [x] ユーザー登録 (`/users/sign_up`)
- [x] ログイン (`/users/sign_in`)
- [x] ログアウト
- [x] 認証状態の表示切り替え

### ✅ 基本機能
- [x] ホームページ表示 (`/`)
- [x] ヘルスチェック (`/up`)
- [x] Railsサーバー起動

## 技術的メモ

### Devise設定
- デフォルト設定で導入
- 必要に応じてカスタマイズ可能

### JavaScript設定
- Importmap使用
- Stimulus controllers設定済み
- React統合の準備完了

### データベース
- development.sqlite3使用
- マイグレーション実行済み

---

**最終更新**: 2025年7月20日
**ステータス**: 基本的な認証機能まで実装完了、React+Protobuf統合待ち
