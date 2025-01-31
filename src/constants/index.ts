export const SWITCH_OFFSET_HEIGHT = 320 // ヘッダーの色を切り替えるスクロール量
export const FETCH_EVENT_LIMIT = 40 // イベント一覧の取得件数
export const FETCH_USER_LIMIT = 40 // ユーザー一覧の取得件数
export const FETCH_GYM_LIMIT = 40 // ジム一覧の取得件数
export const FETCH_PROGRAM_LIMIT = 40 // プログラム一覧の取得件数

// APIのレスポンスメッセージを定数として管理
export const RESPONSE_MESSAGE = {
  USER_NOT_FOUND: 'ユーザーが見つかりませんでした',
  USER_EXISTS: '既に登録されているユーザーが存在します',
  // USER_NOT_ACTIVATED: 'アカウントが有効化されていないためアカウントを有効化してください',
  // USER_UPDATE_SUCCESS: 'ユーザー情報を更新しました',
  // USER_UPDATE_FAILED: 'ユーザー情報の更新に失敗しました',

  // ACTIVATE_SUCCESS: 'アクティベートしました',
  // ACTIVATE_FAILED: 'アクティベートに失敗しました',
  REGISTRATION_SUCCESS: '登録されたメールアドレスにメールを送信しましたのでご確認ください',
  // REGISTRATION_FAILED: 'ユーザーの登録に失敗しました',
  // PASSWORD_CONFIRM_FAILED: 'パスワードが一致しません',
  LOGIN_SUCCESS: 'ログインしました！',
  LOGIN_FAILED: 'メールアドレスかパスワードが間違っています',

  GYM_CREATE_SUCCESS: 'ジムを作成しました',
  GYM_UPDATE_SUCCESS: 'ジムを更新しました',
  GYM_CREATE_FAILED: 'ジムの作成に失敗しました',
  GYM_NOT_FOUND: 'ジムが見つかりませんでした',

  PROGRAM_NOT_FOUND: 'プログラムが見つかりません',
  PROGRAM_CREATE_SUCCESS: 'プログラムを作成しました',
  // PROGRAM_CREATE_FAILED: 'プログラムの作成に失敗しました',
  PROGRAM_UPDATE_SUCCESS: 'プログラムを更新しました',
  // PROGRAM_UPDATE_FAILED: 'プログラムの更新に失敗しました',

  // EVENT_CREATE_SUCCESS: 'イベントを作成しました',
  // EVENT_CREATE_FAILED: 'イベントの作成に失敗しました',
  // EVENT_NOT_FOUND: 'イベントが見つかりません',
  // DUPLICATE_CALENDAR_CODE: 'カレンダーコードが重複しています',

  // ENTRY_EXISTS: '既にエントリーされています',
  // ENTRY_CREATE_SUCCESS: 'エントリーしました',
  // ENTRY_CREATE_FAILED: 'エントリーに失敗しました',
  // ENTRY_UPDATE_SUCCESS: 'エントリーを更新しました',
  // ENTRY_NOT_FOUND: 'エントリーが見つかりません',
  // ENTRY_CANCEL_SUCCESS: 'エントリーをキャンセルしました',

  IMAGE_BAD_REQUEST: '画像が正しく登録されていません',
  IMAGE_UPLOAD_SUCCESS: '画像をアップロードしました',
  IMAGE_UPLOAD_FAILED: '画像のアップロードに失敗しました',
  // INVALID_REQUEST: '入力された値が正しくありません',

  // NOTICE_NOT_FOUND: 'お知らせが見つかりません',
  // NOTICE_CREATE_SUCCESS: 'お知らせを作成しました',
  // NOTICE_UPDATE_SUCCESS: 'お知らせを更新しました',
  // NOTICE_UPDATE_FAILED: 'お知らせの更新に失敗しました',

  // MATCH_SEND_SUCCESS: 'リクエストを送信しました',

  // CHAT_CREATE_SUCCESS: 'チャットのメッセージを投稿しました！',
  // CHAT_CREATE_FAILED: 'チャットのメッセージの投稿に失敗しました',
  UNAUTHORIZED: '認証に失敗しました',
  BAD_REQUEST: 'リクエストが正しくありません',
  INTERNAL_SERVER_ERROR: 'サーバーエラーが発生しました。しばらく時間をおいて再度お試しください',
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
