import { UserRole } from '@prisma/client'
import { z } from 'zod'

const roleKeys = Object.keys(UserRole) as [keyof typeof UserRole] // ROLEのキーを配列として取得

// 職業のスキーマ
export const RoleSchema = z.enum(roleKeys, {
  required_error: 'ロールを選択してください', // 未入力時のエラーメッセージ
  invalid_type_error: '無効な職業が選択されています', // 無効な値が入力された時のエラーメッセージ
})
