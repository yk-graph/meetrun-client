import { z } from 'zod'

import { PROGRAM_TYPE } from '@/constants'

const programTypeKeys = Object.keys(PROGRAM_TYPE) as [keyof typeof PROGRAM_TYPE] // AGEのキーを配列として取得

// 年齢のスキーマ
export const programTypeSchema = z.enum(programTypeKeys, {
  required_error: 'プログラムの種別を選択してください', // 未入力時のエラーメッセージ
  invalid_type_error: '無効な年齢が選択されています', // 無効な値が入力された時のエラーメッセージ
})
