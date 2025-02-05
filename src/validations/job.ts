import { Job } from '@prisma/client'
import { z } from 'zod'

const jobKeys = Object.keys(Job) as [keyof typeof Job] // JOBのキーを配列として取得

// 職業のスキーマ
export const JobSchema = z.enum(jobKeys, {
  required_error: '職業を選択してください', // 未入力時のエラーメッセージ
  invalid_type_error: '無効な職業が選択されています', // 無効な値が入力された時のエラーメッセージ
})
