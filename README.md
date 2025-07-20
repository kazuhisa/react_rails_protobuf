# React Rails Protobuf

Rails 8 + React + Protocol Buffers を統合したWebアプリケーションプロジェクト

## 🚀 現在の実装状況

### ✅ 完了済み
- Rails 8 アプリケーション基盤
- Devise認証システム（ログイン/ログアウト/サインアップ）
- 基本的なUI（ホームページ、認証状態表示）
- Dev Container環境

### 🏗️ 実装予定
- React コンポーネント統合
- Protocol Buffers による API通信
- フロントエンド機能拡張

## 📋 必要要件

* Ruby 3.4.4
* Rails 8.0.2
* Node.js (Dev Container環境)
* SQLite (開発環境) / PostgreSQL (本番環境)

## 🛠️ セットアップ手順

### Dev Container使用（推奨）
```bash
# VS CodeでDev Containerを開く
# 全ての依存関係が自動でセットアップされます
```

### ローカル環境
```bash
# リポジトリをクローン
git clone <repository-url>
cd react_rails_protobuf

# 依存関係をインストール
bundle install

# データベースをセットアップ
bin/rails db:create
bin/rails db:migrate

# サーバーを起動
bin/rails server
```

## 🏃‍♂️ アプリケーションの起動

```bash
# 開発サーバー起動
bin/rails server

# または VS Code タスクを使用
# Ctrl+Shift+P -> "Tasks: Run Task" -> "Start Rails Server"
```

アプリケーションは http://localhost:3000 でアクセス可能です。

## 🗂️ プロジェクト構造

```
app/
├── controllers/         # コントローラー
├── models/             # モデル（User with Devise）
├── views/              # ビュー（ERB テンプレート）
└── javascript/         # JavaScript/React（予定）

config/
├── routes.rb           # ルーティング設定
├── database.yml        # データベース設定
└── initializers/       # 初期化設定

db/
├── migrate/            # マイグレーションファイル
└── schema.rb          # データベーススキーマ
```

## 🔐 認証機能

Deviseを使用したユーザー認証システム：

- **サインアップ**: `/users/sign_up`
- **ログイン**: `/users/sign_in`
- **ログアウト**: 認証後のページからリンク

## 🧪 テスト実行

```bash
# 全てのテストを実行
bin/rails test

# システムテストを実行
bin/rails test:system
```

## 📚 技術スタック

- **Backend**: Rails 8.0.2 + Puma
- **Authentication**: Devise
- **Frontend**: Stimulus + Turbo (+ React予定)
- **Database**: SQLite (dev) / PostgreSQL (prod)
- **Asset Pipeline**: Propshaft
- **JavaScript**: Import Maps + ES6 Modules

## 🚀 デプロイメント

```bash
# Kamal を使用したDocker デプロイメント
bin/kamal deploy
```

## 📖 開発ドキュメント

プロジェクトの詳細情報：
- [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) - プロジェクトの全体的なコンテキスト
- [DEPENDENCIES_CONTEXT.md](./DEPENDENCIES_CONTEXT.md) - 依存関係と設定詳細

## 🤝 コントリビューション

1. ブランチを作成
2. 変更を実装
3. テストを実行
4. プルリクエストを作成

---

**最終更新**: 2025年7月20日
