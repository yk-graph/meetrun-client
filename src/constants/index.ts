export const SWITCH_OFFSET_HEIGHT = 320 // ヘッダーの色を切り替えるスクロール量
export const FETCH_EVENT_LIMIT = 40 // イベント一覧の取得件数
export const FETCH_USER_LIMIT = 40 // ユーザー一覧の取得件数
export const FETCH_GYM_LIMIT = 40 // ジム一覧の取得件数
export const FETCH_PROGRAM_LIMIT = 40 // プログラム一覧の取得件数
export const FETCH_CONTENT_LIMIT = 40 // コンテンツ一覧の取得件数
export const FETCH_ENTRY_LIMIT = 40 // エントリー一覧の取得件数
export const FETCH_MATCH_LIMIT = 40 // マッチング一覧の取得件数

export const LINE_ACCOUNT_URL = 'https://lin.ee/0bg9YWn' // LINE公式アカウントのURL

// APIのレスポンスメッセージを定数として管理
export const RESPONSE_MESSAGE = {
  USER_NOT_FOUND: 'ユーザーが見つかりませんでした',
  USER_EXISTS: '既に登録されているユーザーが存在します',
  USER_CREATE_FAILED: 'ユーザーの作成に失敗しました',
  USER_CREATE_SUCCESS: 'ユーザーを作成しました',
  USER_UPDATE_SUCCESS: 'ユーザー情報を更新しました',
  USER_UPDATE_FAILED: 'ユーザー情報の更新に失敗しました',

  REGISTRATION_SUCCESS: '登録完了しました！MeetRunをお楽しみください！',
  LOGIN_SUCCESS: 'ログインしました！',
  LOGIN_FAILED: 'メールアドレスかパスワードが間違っています',

  GYM_CREATE_SUCCESS: 'ジムを作成しました',
  GYM_UPDATE_SUCCESS: 'ジムを更新しました',
  GYM_CREATE_FAILED: 'ジムの作成に失敗しました',
  GYM_DUPLICATE_SUCCESS: `ジムを複製しました\n必ず編集画面からジム情報を更新してください`,
  GYM_NOT_FOUND: 'ジムが見つかりませんでした',
  GYM_ID_REQUIRED: 'ジムIDが必要です',

  PROGRAM_NOT_FOUND: 'プログラムが見つかりません',
  PROGRAM_CREATE_SUCCESS: 'プログラムを作成しました',
  PROGRAM_UPDATE_SUCCESS: 'プログラムを更新しました',
  PROGRAM_ID_REQUIRED: 'プログラムIDが必要です',

  NOTE_BAD_REQUEST: 'プログラムの補足情報が正しく登録されていません',

  CONTENT_CREATE_SUCCESS: 'ジムとプログラムを連携しました',
  CONTENT_DELETE_SUCCESS: 'ジムとプログラムの連携を解除しました',
  CONTENT_ALREADY_EXISTS: '既にコンテンツが存在します',
  CONTENT_NOT_FOUND: 'コンテンツが見つかりません',

  ENTRY_CREATE_SUCCESS: 'エントリーしました',
  ENTRY_UPDATE_SUCCESS: 'エントリー情報を更新しました',

  MATCH_CREATE_SUCCESS: 'マッチングリクエストを送信しました',
  MATCH_UPDATE_SUCCESS: 'マッチングリクエストを更新しました',

  IMAGE_BAD_REQUEST: '画像が正しく登録されていません',
  IMAGE_UPLOAD_SUCCESS: '画像をアップロードしました',
  IMAGE_UPLOAD_FAILED: '画像のアップロードに失敗しました',
  // INVALID_REQUEST: '入力された値が正しくありません',

  SEND_MAIL_ERROR: 'メールの送信に失敗しました',
  SEND_MAIL_SUCCESS: 'メールを送信しました',
  PASSWORD_FORGET_SUCCESS:
    'パスワード再設定用のメールを送信しました。メールをご確認いただき、24時間以内に再設定を行ってください',
  PASSWORD_RESET_SUCCESS: 'パスワードを再設定しました',
  VALID_PASSWORD_RESET_TOKEN: 'パスワード再設定用のトークンが有効です',
  INVALID_PASSWORD_RESET_TOKEN: '有効期間を過ぎているため、再度パスワード再設定を行ってください',

  UNAUTHORIZED: '認証に失敗しました',
  BAD_REQUEST: 'リクエストが正しくありません',
  INTERNAL_SERVER_ERROR: 'サーバーエラーが発生しました。しばらく時間をおいて再度お試しください',
} as const

export const ROLE = {
  ADMIN: '管理者',
  // CREATOR: 'プログラム提供者',
  // STAFF: 'ジムスタッフ',
  USER: '一般',
} as const

export const GENDER = {
  MALE: '男性',
  FEMALE: '女性',
  OTHER: 'その他',
  UNSPECIFIED: '未指定',
} as const

export const AGE = {
  TEEN: '10代',
  TWENTY: '20代',
  THIRTY: '30代',
  FORTY: '40代',
  FIFTY: '50代',
  SIXTY: '60代',
  SEVENTY: '70代以上',
  UNSPECIFIED: '未指定',
} as const

export const JOB = {
  EXECUTIVE: '経営者',
  EMPLOYEE: '会社員',
  GOVERNMENT: '公務員',
  PROFESSIONAL: '専門職',
  FREELANCE: 'フリーランス',
  PART: 'パート・アルバイト',
  STUDENT: '学生',
  OTHER: 'その他',
  UNSPECIFIED: '未指定',
} as const

export const PROGRAM_CATEGORY = {
  RUNNING: 'ランニング',
  TRAINING: 'トレーニング',
  TOUR: 'ランニングツアー',
  EVENT: 'スポーツイベント',
  PARSONAL: 'パーソナル',
  BALL: 'ボールスポーツ',
} as const

export const WEEKDAY = {
  0: '日',
  1: '月',
  2: '火',
  3: '水',
  4: '木',
  5: '金',
  6: '土',
} as const

export const ENTRY_STATUS = {
  PENDING: '未対応',
  IN_PROGRESS: '調整中',
  FIXED: '確定済',
  COMPLETED: '実施済',
  CANCELED: 'キャンセル',
} as const
