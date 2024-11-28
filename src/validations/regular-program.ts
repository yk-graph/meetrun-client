import * as z from 'zod'

import { baseProgramSchema } from './base-program'

// Tips: バリデーションスキーマに引数を渡して動的にバリデーションを変更するテクニック
export const RegularProgramSchema = (currentProgramIds: string[]) =>
  z
    .object({
      weekdays: z
        .array(z.string())
        .refine((value) => value.some((item) => item), { message: '1つ以上曜日を選択してください' }),
      startAt: z.date().min(new Date(), '開始日を選択してください'),
      endAt: z.date().min(new Date(), '終了日を選択してください'),
    })
    .merge(baseProgramSchema(currentProgramIds)) // Tips: 他のファイルで定義したzodのスキーマをそのまま使いたい場合は .merge を使う

// Tips: 関数型で作成したzodのスキーマから型を取得する方法 | ReturnTypeを使って定義したスキーマから型を取得する
export type RegularProgramSchemaType = z.infer<ReturnType<typeof RegularProgramSchema>>
