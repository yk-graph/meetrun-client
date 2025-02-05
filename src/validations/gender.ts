import { z } from 'zod'

import { GENDER } from '@/constants'

const genderKeys = Object.keys(GENDER) as [keyof typeof GENDER] // GENDERのキーを配列として取得

// 性別のスキーマ
export const GenderSchema = z.enum(genderKeys, {
  required_error: '性別を選択してください', // 未入力時のエラーメッセージ
  invalid_type_error: '無効な性別が選択されています', // 無効な値が入力された時のエラーメッセージ
})
