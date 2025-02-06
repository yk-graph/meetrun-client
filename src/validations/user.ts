import * as z from 'zod'

import { ImageFileSchema } from './image-file'
import { AgeSchema } from './age'
import { GenderSchema } from './gender'
import { JobSchema } from './job'
import { RoleSchema } from './role'

export const UserSchema = z.object({
  id: z.string(),
  email: z.string(),
  name: z.string().min(1, { message: '名前の入力は必須です' }),
  tel: z
    .string()
    .min(1, { message: '電話番号の入力は必須です' })
    .regex(/^0[5789]0-[0-9]{4}-[0-9]{4}$/, { message: '電話番号の形式が正しくありません' }),
  role: RoleSchema,
  avatarFile: ImageFileSchema, // 入力フォームでは画像ファイルのバリデーションを実行 *実際に保存する値はGoogleCloudStorageのURLになる
  avatarUrl: z.string().nullable().optional(), // 画像ファイルのGoogleCloudStorageのURL
  currentAvatarUrl: z.string().nullable().optional(), // 現在の画像ファイルのGoogleCloudStorageのURL | 画像ファイルの更新時に使用
  coverImage: z.string().min(1, 'カバー画像の入力は必須です'),
  gender: GenderSchema,
  age: AgeSchema,
  job: JobSchema,
  profile: z.string().nullable().optional(),
  message: z.string().nullable().optional(),
  company: z.string().nullable().optional(),
  position: z.string().nullable().optional(),
  travel: z.string().nullable().optional(),
  sport: z.string().nullable().optional(),
  requireMatching: z.boolean(),
  stories: z
    .array(z.object({ title: z.string(), content: z.string() }))
    .nullable()
    .optional(),
  activeAreaCityCodes: z.array(z.string()).min(1, '活動エリアを1つ以上選択してください'),
  // .max(10, '活動エリアは最大10個まで選択可能です'), // 使用変更につき活動エリアは無制限で選択可能に変更
})

export type UserSchemaType = z.infer<typeof UserSchema>
