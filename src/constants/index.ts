export const SWITCH_OFFSET_HEIGHT = 320 // ヘッダーの色を切り替えるスクロール量

// APIのレスポンスメッセージを定数として管理
export const API_MESSAGES = {
  USER_EXISTS: '既に登録されているユーザーが存在します',
  REGISTRATION_SUCCESS: '登録されたメールアドレスにメールを送信しましたのでご確認ください',
  REGISTRATION_FAILED: 'ユーザーの登録に失敗しました',
} as const
