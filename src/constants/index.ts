export const SWITCH_OFFSET_HEIGHT = 320 // ヘッダーの色を切り替えるスクロール量

// APIのレスポンスメッセージを定数として管理
export const API_MESSAGES = {
  USER_EXISTS: '既に登録されているユーザーが存在します',
  USER_ID_NOT_FOUND: 'ユーザーIDが指定されていません',
  USER_NOT_FOUND: 'ユーザーが見つかりません',
  USER_UPDATE_SUCCESS: 'ユーザー情報を更新しました',
  USER_UPDATE_FAILED: 'ユーザー情報の更新に失敗しました',
  REGISTRATION_SUCCESS: '登録されたメールアドレスにメールを送信しましたのでご確認ください',
  REGISTRATION_FAILED: 'ユーザーの登録に失敗しました',
  PASSWORD_CONFIRM_FAILED: 'パスワードが一致しません',
} as const

export const GENDER = {
  MALE: '男性',
  FEMALE: '女性',
  OTHER: 'その他',
} as const

export const AGE = {
  TEEN: '10代',
  TWENTIE: '20代',
  THIRTIE: '30代',
  FORTIE: '40代',
  FIFTIE: '50代',
  SIXTIE: '60代',
  SEVENTIE: '70代以上',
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
} as const
