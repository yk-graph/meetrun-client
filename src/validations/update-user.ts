import { z } from 'zod'

import { activeAreaCityCodeSchema } from './active-area-city-code'
import { ageSchema } from './age'
import { genderSchema } from './gender'
import { jobSchema } from './job'
import { userImageFileSchema } from './user-image-file'

// ユーザースキーマの定義
export const UpdateUserSchema = z.object({
  id: z.string(),
  email: z.string().email('メールアドレスの形式が正しくありません'),
  name: z.string().min(2, '名前は2文字以上で入力してください').max(20, '名前は20文字以内で入力してください'),
  imageFile: userImageFileSchema, // 入力フォームでは画像ファイルのバリデーションを実行 *実際に保存する値はGoogleCloudStorageのURLになる
  currentAvatarUrl: z.string(), // 現在のアバター画像のURL *submit時にはデータは送らない
  avatarUrl: z.string().nullable().optional(), // 画像ファイルのGoogleCloudStorageのURL
  coverImage: z.string().min(1, 'カバー画像を選択してください'),
  gender: genderSchema,
  age: ageSchema,
  job: jobSchema,
  activeAreaCityCodes: activeAreaCityCodeSchema,
  profile: z.string().max(200, 'プロフィールは200文字以内で入力してください').nullable().optional(),
  company: z.string().max(20, '会社名は20文字以内で入力してください').nullable().optional(),
  position: z.string().max(20, '役職は20文字以内で入力してください').nullable().optional(),
  requireMatching: z.boolean(),
})

export type UpdateUserSchemaType = z.infer<typeof UpdateUserSchema>
