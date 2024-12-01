import { z } from 'zod'

import { activeAreaCityCodeSchema } from './active-area-city-code'
import { ageSchema } from './age'
import { genderSchema } from './gender'
import { jobSchema } from './job'
import { passwordSchema } from './password'

// ユーザースキーマの定義
export const ActivateUserSchema = z
  .object({
    // ユーザーアクティベート時に必要な情報
    email: z.string().email('メールアドレスの形式が正しくありません'),
    name: z.string().min(2, '名前は2文字以上で入力してください').max(20, '名前は20文字以内で入力してください'),
    password: passwordSchema,
    confirmPassword: passwordSchema,
    gender: genderSchema,
    age: ageSchema,
    job: jobSchema,
    activeAreaCityCodes: activeAreaCityCodeSchema,
    requireMatching: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'パスワードが一致しません',
    path: ['confirmPassword'], // エラーメッセージをconfirmPassword項目に表示
  })

export type ActivateUserSchemaType = z.infer<typeof ActivateUserSchema>
