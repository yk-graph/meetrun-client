import * as z from 'zod'

export const GymSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'ジム名の入力は必須です').max(12, '12文字以内で入力してください'),
  metaTitle: z.string().min(1, 'SEOのタイトルの入力は必須です').max(40, '40文字以内で入力してください'),
  metaDescription: z.string().min(1, 'SEOのディスクリプションの入力は必須です').max(80, '80文字以内で入力してください'),
  tagline: z.string().min(1, 'キャッチコピーの入力は必須です').max(120, '120文字以内で入力してください'),
  prefectureCode: z.string(),
  cityCode: z.string(),
  access: z.string().min(1, 'アクセス情報の入力は必須です').max(120, '120文字以内で入力してください'),
  location: z.string().min(1, '場所の入力は必須です').max(80, '80文字以内で入力してください'),
})

export type GymSchemaType = z.infer<typeof GymSchema>
