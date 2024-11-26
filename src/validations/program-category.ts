import { z } from 'zod'

import { PROGRAM_CATEGORY } from '@/constants'

const programCategoryKeys = Object.keys(PROGRAM_CATEGORY) as [keyof typeof PROGRAM_CATEGORY] // AGEのキーを配列として取得

// 年齢のスキーマ
export const programCategorySchema = z.enum(programCategoryKeys, {
  required_error: 'プログラムのカテゴリーを選択してください', // 未入力時のエラーメッセージ
  invalid_type_error: '無効な年齢が選択されています', // 無効な値が入力された時のエラーメッセージ
})
