# Database Schema Context

## 現在のデータベース構造

### スキーマバージョン
- **Active Record Schema**: `8.0`
- **最新マイグレーション**: `20250720041119` (Devise users作成)

### テーブル構造

#### users テーブル
```sql
CREATE TABLE "users" (
  "id" SERIAL PRIMARY KEY,
  "email" VARCHAR DEFAULT '' NOT NULL,
  "encrypted_password" VARCHAR DEFAULT '' NOT NULL,
  "reset_password_token" VARCHAR,
  "reset_password_sent_at" TIMESTAMP,
  "remember_created_at" TIMESTAMP,
  "created_at" TIMESTAMP NOT NULL,
  "updated_at" TIMESTAMP NOT NULL
);

-- インデックス
CREATE UNIQUE INDEX "index_users_on_email" ON "users" ("email");
CREATE UNIQUE INDEX "index_users_on_reset_password_token" ON "users" ("reset_password_token");
```

### Deviseフィールド詳細

#### 必須フィールド
- `email`: ユーザーのメールアドレス（ログインID）
- `encrypted_password`: 暗号化されたパスワード

#### パスワードリセット機能
- `reset_password_token`: パスワードリセット用トークン
- `reset_password_sent_at`: リセットメール送信日時

#### Remember Me機能
- `remember_created_at`: ログイン保持機能の作成日時

#### タイムスタンプ
- `created_at`: レコード作成日時
- `updated_at`: レコード更新日時

## マイグレーション履歴

### 2025-07-20 04:11:19 - Devise Create Users
```ruby
# db/migrate/20250720041119_devise_create_users.rb
class DeviseCreateUsers < ActiveRecord::Migration[8.0]
  def change
    create_table :users do |t|
      t.string :email,              null: false, default: ""
      t.string :encrypted_password, null: false, default: ""
      t.string   :reset_password_token
      t.datetime :reset_password_sent_at
      t.datetime :remember_created_at
      t.timestamps null: false
    end
    add_index :users, :email,                unique: true
    add_index :users, :reset_password_token, unique: true
  end
end
```

## 今後の拡張予定

### 追加予定のテーブル/フィールド

#### ユーザープロフィール拡張
```sql
-- ユーザープロフィール情報
ALTER TABLE users ADD COLUMN first_name VARCHAR;
ALTER TABLE users ADD COLUMN last_name VARCHAR;
ALTER TABLE users ADD COLUMN avatar_url VARCHAR;
ALTER TABLE users ADD COLUMN bio TEXT;
```

#### React関連データ
```sql
-- フロントエンド状態管理用
CREATE TABLE user_preferences (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  preferences JSONB,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);
```

#### Protocol Buffers メッセージログ
```sql
-- API通信ログ（デバッグ用）
CREATE TABLE api_messages (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  message_type VARCHAR NOT NULL,
  protobuf_data BYTEA,
  created_at TIMESTAMP NOT NULL
);
```

## データベース操作コマンド

### 開発環境
```bash
# データベース作成
bin/rails db:create

# マイグレーション実行
bin/rails db:migrate

# データベースリセット
bin/rails db:reset

# シードデータ投入
bin/rails db:seed

# データベース状態確認
bin/rails db:version
```

### 本番環境準備
```bash
# 本番環境用データベース作成
RAILS_ENV=production bin/rails db:create

# 本番環境用マイグレーション
RAILS_ENV=production bin/rails db:migrate
```

## バックアップ・復元

### SQLite (開発環境)
```bash
# バックアップ
cp db/development.sqlite3 db/backup_$(date +%Y%m%d).sqlite3

# 復元
cp db/backup_20250720.sqlite3 db/development.sqlite3
```

### PostgreSQL (本番環境)
```bash
# ダンプ作成
pg_dump $DATABASE_URL > backup.sql

# 復元
psql $DATABASE_URL < backup.sql
```

---

**最終更新**: 2025年7月20日
**データベース**: SQLite (開発) / PostgreSQL (本番予定)
