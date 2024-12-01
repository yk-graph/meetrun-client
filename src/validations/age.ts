import { z } from 'zod'

import { AGE } from '@/constants'

const ageKeys = Object.keys(AGE) as [keyof typeof AGE] // AGEのキーを配列として取得

// 年齢のスキーマ
export const ageSchema = z.enum(ageKeys, {
  required_error: '年齢を選択してください', // 未入力時のエラーメッセージ
  invalid_type_error: '無効な年齢が選択されています', // 無効な値が入力された時のエラーメッセージ
})
