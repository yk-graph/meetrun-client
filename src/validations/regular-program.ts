import * as z from 'zod'

import { baseProgramSchema } from './base-program'

// Tips: バリデーションスキーマに引数を渡して動的にバリデーションを変更するテクニック
// export const RegularProgramSchema = (currentProgramIds: string[]) =>
//   z
//     .object({
//       programFee: z.string().min(1, 'プログラム料金を入力してください'),
//       weekdays: z
//         .array(z.string())
//         .refine((value) => value.some((item) => item), { message: '1つ以上曜日を選択してください' }),
//     })
//     .merge(baseProgramSchema(currentProgramIds)) // Tips: 他のファイルで定義したzodのスキーマをそのまま使いたい場合は .merge を使う

// Tips: 関数型で作成したzodのスキーマから型を取得する方法 | ReturnTypeを使って定義したスキーマから型を取得する
// export type RegularProgramSchemaType = z.infer<ReturnType<typeof RegularProgramSchema>>

export const RegularProgramSchema = z.object({
  ...baseProgramSchema.shape,
  weekdays: z
    .array(z.string())
    .refine((value) => value.some((item) => item), { message: '1つ以上曜日を選択してください' }),
  startHour: z.string().regex(/^([01]?[0-9]|2[0-3])$/, '開始時刻を入力してください'),
  startMinute: z.string().regex(/^[0-5][0-9]$/, '開始分を入力してください'),
})

export type RegularProgramSchemaType = z.infer<typeof RegularProgramSchema>

// RegularProgramSchemaからimageFileを削除した型
export type RegularProgramSchemaTypeWithoutImageFile = Omit<RegularProgramSchemaType, 'imageFile'>
