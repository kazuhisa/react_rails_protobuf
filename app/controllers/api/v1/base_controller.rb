class Api::V1::BaseController < ApplicationController
  # API用の共通設定
  skip_before_action :verify_authenticity_token
  respond_to :json

  # API用のエラーハンドリング
  rescue_from ActiveRecord::RecordNotFound, with: :not_found
  rescue_from ActiveRecord::RecordInvalid, with: :unprocessable_entity
  rescue_from ActionController::ParameterMissing, with: :bad_request

  private

  def not_found(exception)
    render json: { error: 'Record not found' }, status: :not_found
  end

  def unprocessable_entity(exception)
    render json: { error: exception.record.errors.full_messages }, status: :unprocessable_entity
  end

  def bad_request(exception)
    render json: { error: exception.message }, status: :bad_request
  end

  # CORS対応
  def set_cors_headers
    headers['Access-Control-Allow-Origin'] = 'http://localhost:5173'
    headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS'
    headers['Access-Control-Allow-Headers'] = 'Origin, Content-Type, Accept, Authorization, Token, X-CSRF-Token'
    headers['Access-Control-Allow-Credentials'] = 'true'
  end
end
