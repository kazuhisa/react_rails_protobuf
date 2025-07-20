# Dependencies & Configuration Context

## Ruby Gems (Gemfile)

### 本番環境依存関係
```ruby
gem "rails", "~> 8.0.2"          # Rails フレームワーク
gem "propshaft"                   # モダンアセットパイプライン
gem "pg", "~> 1.1"               # PostgreSQL (本番用)
gem "puma", ">= 5.0"             # Webサーバー
gem "importmap-rails"            # ESM import maps
gem "turbo-rails"                # Hotwire Turbo (SPA-like)
gem "stimulus-rails"             # Hotwire Stimulus (JavaScript)
gem "jbuilder"                   # JSON API構築
gem "devise"                     # ユーザー認証 ★
gem "tzinfo-data"                # タイムゾーンデータ
gem "solid_cache"                # データベースバックキャッシュ
gem "solid_queue"                # データベースバックジョブキュー
gem "solid_cable"                # データベースバックAction Cable
gem "bootsnap"                   # 起動時間短縮
gem "kamal"                      # Docker デプロイメント
gem "thruster"                   # HTTP アセットキャッシュ/圧縮
```

### 開発・テスト環境依存関係
```ruby
# development, test
gem "debug"                      # デバッグツール
gem "brakeman"                   # セキュリティ静的解析
gem "rubocop-rails-omakase"      # コードスタイル

# development only
gem "web-console"                # 例外ページでのコンソール

# test only
gem "capybara"                   # システムテスト
gem "selenium-webdriver"         # ブラウザ自動化
```

## データベース設定

### 開発環境 (config/database.yml)
```yaml
development:
  adapter: sqlite3
  database: db/development.sqlite3
  timeout: 5000
```

### 本番環境用設定
- PostgreSQL (`pg` gem)
- 環境変数での接続設定

## JavaScript 設定

### Import Map (config/importmap.rb)
- ES6 modules使用
- Stimulus controllers
- Turbo統合

### 既存JSファイル
```
app/javascript/
├── application.js           # エントリーポイント
└── controllers/
    ├── application.js       # Stimulus application
    ├── hello_controller.js  # サンプルコントローラー
    └── index.js            # コントローラー登録
```

## Devise設定

### 生成されたファイル
- `config/initializers/devise.rb` - Devise設定
- `config/locales/devise.en.yml` - 英語ローカライゼーション
- `db/migrate/20250720041119_devise_create_users.rb` - ユーザーテーブル

### Deviseモジュール (User model)
```ruby
class User < ApplicationRecord
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable
end
```

## Rails設定ファイル

### 重要な設定
- `config/application.rb` - アプリケーション基本設定
- `config/routes.rb` - ルーティング設定
- `config/puma.rb` - Webサーバー設定
- `config/environments/` - 環境別設定

### Asset設定
- Propshaft使用 (Sprocketsの後継)
- CSS: `app/assets/stylesheets/application.css`
- Images: `app/assets/images/`

## 今後の拡張予定

### React統合のために追加予定
```ruby
# 追加予定のgem例
gem "react-rails"            # React統合
gem "shakapacker"           # Webpack統合（必要に応じて）
```

### Protocol Buffers統合のために追加予定
```ruby
# 追加予定のgem例
gem "google-protobuf"       # Protocol Buffers
gem "grpc"                  # gRPC（必要に応じて）
```

---

**最終更新**: 2025年7月20日
