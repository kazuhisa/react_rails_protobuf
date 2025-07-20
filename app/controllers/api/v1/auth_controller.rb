class Api::V1::AuthController < Api::V1::BaseController
  before_action :authenticate_user!, except: [:create, :signup, :csrf]
  before_action :set_cors_headers

  # ログイン
  def create
    user = User.find_by(email: params[:user][:email])

    if user&.valid_password?(params[:user][:password])
      sign_in(user)
      render json: {
        user: user_json(user),
        token: csrf_token,
        message: 'ログインに成功しました'
      }, status: :ok
    else
      render json: {
        error: 'メールアドレスまたはパスワードが間違っています'
      }, status: :unauthorized
    end
  end

  # サインアップ
  def signup
    user = User.new(user_params)

    if user.save
      sign_in(user)
      render json: {
        user: user_json(user),
        token: csrf_token,
        message: 'アカウントが作成されました'
      }, status: :created
    else
      render json: {
        error: user.errors.full_messages.join(', ')
      }, status: :unprocessable_entity
    end
  end

  # ログアウト
  def destroy
    sign_out(current_user)
    render json: { message: 'ログアウトしました' }, status: :ok
  end

  # 現在のユーザー情報
  def show
    render json: user_json(current_user), status: :ok
  end

  # CSRFトークン取得
  def csrf
    render json: { csrf_token: csrf_token }, status: :ok
  end

  private

  def user_params
    params.require(:user).permit(:email, :password, :password_confirmation)
  end

  def user_json(user)
    {
      id: user.id,
      email: user.email,
      created_at: user.created_at,
      updated_at: user.updated_at
    }
  end

  def csrf_token
    form_authenticity_token
  end
end
