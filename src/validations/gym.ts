import * as z from 'zod'

import { GymStationSchema } from './gym-station'
import { ImageFileSchema } from './image-file'

export const GymSchema = z.object({
  name: z.string().min(1, 'ジム名の入力は必須です').max(10, '10文字以内で入力してください'),
  tagline: z.string().min(1, 'キャッチコピーの入力は必須です').max(120, '120文字以内で入力してください'),
  imageFile: ImageFileSchema, // 入力フォームでは画像ファイルのバリデーションを実行 *実際に保存する値はGoogleCloudStorageのURLになる
  imageUrl: z.string().nullable().optional(), // 画像ファイルのGoogleCloudStorageのURL
  access: z.string().min(1, 'アクセス情報の入力は必須です').max(120, '120文字以内で入力してください'),
  prefectureCode: z.string(),
  cityCode: z.string(),
  lat: z
    .number()
    .min(-90)
    .max(90)
    .refine((val) => !isNaN(val), {
      message: '有効な数値である必要があります',
    }),
  lng: z
    .number()
    .min(-180)
    .max(180)
    .refine((val) => !isNaN(val), {
      message: '有効な数値である必要があります',
    }),
  metaTitle: z.string().min(1, 'SEOのタイトルの入力は必須です').max(40, '40文字以内で入力してください'),
  metaDescription: z.string().min(1, 'SEOのディスクリプションの入力は必須です').max(80, '80文字以内で入力してください'),
  staffs: z.array(z.string()).min(1, 'ジムスタッフの登録は必須です'),
  stations: z.array(GymStationSchema).min(1, '最寄り駅の登録は必須です'),
})

export type GymSchemaType = z.infer<typeof GymSchema>
