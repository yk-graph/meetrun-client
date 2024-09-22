import * as z from 'zod'

export const AdminGymSchema = z.object({
  ownerId: z.string().optional(),
  prefectureId: z.string().min(1, '都道府県を選択してください'),
  cityId: z.string().min(1, '市区町村を選択してください'),
  name: z.string().min(1, 'ジム名を入力してください'),
  description: z
    .string()
    .min(1, 'ジムのSEO文章を入力してください')
    .max(120, 'ジムのSEO文章は120文字以内で入力してください'),
  tagline: z.string().optional(),
  imageUrl: z.string().min(1, 'ジムの画像を選択してください'),
  location: z.string().optional(),
  access: z.string().optional(),
  lat: z
    .number()
    .min(-90)
    .max(90)
    .multipleOf(0.000001) // 小数点以下6桁まで
    .refine((val) => !isNaN(val), {
      message: '有効な数値である必要があります',
    }),
  lng: z
    .number()
    .min(-180)
    .max(180)
    .multipleOf(0.000001) // 小数点以下6桁まで
    .refine((val) => !isNaN(val), {
      message: '有効な数値である必要があります',
    }),
})
