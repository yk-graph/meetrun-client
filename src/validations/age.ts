import { Age } from '@prisma/client'
import { z } from 'zod'

const ageKeys = Object.keys(Age) as [keyof typeof Age] // AGEのキーを配列として取得

// 年齢のスキーマ
export const AgeSchema = z.enum(ageKeys, {
  required_error: '年齢を選択してください', // 未入力時のエラーメッセージ
  invalid_type_error: '無効な年齢が選択されています', // 無効な値が入力された時のエラーメッセージ
})
