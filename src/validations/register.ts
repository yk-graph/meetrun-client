import * as z from 'zod'

import { ImageFileSchema } from './image-file'

export const RegisterSchema = z
  .object({
    name: z.string().min(1, { message: '名前の入力は必須です' }),
    email: z.string().email({ message: 'メールアドレスの入力は必須です' }),
    tel: z
      .string()
      .min(1, { message: '電話番号の入力は必須です' })
      .regex(/^0[5789]0-[0-9]{4}-[0-9]{4}$/, { message: '電話番号の形式が正しくありません' }),
    activeAreaCityCodes: z
      .array(z.string())
      .min(1, '活動エリアを1つ以上選択してください')
      .max(10, '活動エリアは最大10個まで選択可能です'),
    avatarFile: ImageFileSchema, // 入力フォームでは画像ファイルのバリデーションを実行 *実際に保存する値はGoogleCloudStorageのURLになる
    avatarUrl: z.string().nullable().optional(), // 画像ファイルのGoogleCloudStorageのURL
    password: z.string().min(8, { message: 'パスワードは8文字以上で入力してください' }),
    confirmPassword: z.string().min(8, { message: 'パスワードは8文字以上で入力してください' }),
    requireMatching: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'パスワードが一致しません',
  })

export type RegisterSchemaType = z.infer<typeof RegisterSchema>
