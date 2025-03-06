import * as z from 'zod'

import { GymStationSchema } from './gym-station'
import { ImageFileSchema } from './image-file'
import { GymRecommendSchema } from './gym-recommend'

export const GymSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'ジム名の入力は必須です').max(15, '15文字以内で入力してください'),
  subName: z.string().min(1, 'サブタイトルの入力は必須です'),
  tagline: z.string().min(1, 'キャッチコピーの入力は必須です'),
  imageFile: ImageFileSchema, // 入力フォームでは画像ファイルのバリデーションを実行 *実際に保存する値はGoogleCloudStorageのURLになる
  imageUrl: z.string().nullable().optional(), // 画像ファイルのGoogleCloudStorageのURL
  currentImageUrl: z.string().nullable().optional(), // 現在登録されている画像のURL *submit時にはデータは送らない
  info: z.string().min(1, 'ジム情報の入力は必須です'),
  location: z.string().min(1, '公園名の入力は必須です').max(10, '10文字以内で入力してください'),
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
  locatinLink: z.string().nullable().optional(), // 公園の情報 *リンク
  snsLink: z.string().nullable().optional(), // sns情報 *リンク
  externalLink: z.string().nullable().optional(), // その他 *リンク
  metaTitle: z.string().min(1, 'SEOのタイトルの入力は必須です').max(40, '40文字以内で入力してください'),
  metaDescription: z.string().min(1, 'SEOのディスクリプションの入力は必須です').max(80, '80文字以内で入力してください'),
  staffs: z.array(z.string()).min(1, 'ジムスタッフの登録は必須です'),
  stations: z.array(GymStationSchema).min(1, '最寄り駅の登録は必須です'),
  recommends: z.array(GymRecommendSchema), // PR情報のスキーマ
  selectUsers: z.array(
    z.object({
      userId: z.string(),
      name: z.string(),
      avatarUrl: z.string(),
    }),
  ), // ジムスタッフの選択ユーザー情報を保持するためのスキーマ *データ送信時には削除される
})

export type GymSchemaType = z.infer<typeof GymSchema>
