import { z } from 'zod'

import { ageSchema } from './age'
import { genderSchema } from './gender'
import { jobSchema } from './job'
import { passwordWithConfirmationSchema } from './password'

// ユーザースキーマの定義
export const ActivateSchema = z.object({
  // ユーザーアクティベート時に必要な情報
  name: z.string().min(2, '名前は2文字以上で入力してください').max(20, '名前は20文字以内で入力してください'),
  passwordWithConfirmationSchema, // パスワード関連のスキーマを組み込む
  gender: genderSchema,
  age: ageSchema,
  job: jobSchema,
  // 任意の情報
  avatarUrl: z.string().url().nullable().optional(),
  coverImage: z.string().nullable().optional(),
  profile: z.string().nullable().optional(),
  company: z.string().nullable().optional(),
  position: z.string().nullable().optional(),
  requireMatching: z.boolean().default(true),
  // SNSのバリデーション
  facebook: z.string().url().nullable().optional(),
  twitter: z.string().url().nullable().optional(),
  instagram: z.string().url().nullable().optional(),
  threads: z.string().url().nullable().optional(),
})

export type ActivateSchemaType = z.infer<typeof ActivateSchema>
