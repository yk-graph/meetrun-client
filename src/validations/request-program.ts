import * as z from 'zod'

import { baseProgramSchema } from './base-program'

// Tips: バリデーションスキーマに引数を渡して動的にバリデーションを変更するテクニック
export const RequestProgramSchema = (currentProgramIds: string[]) =>
  z
    .object({
      programFee: z.string().min(1, 'プログラム料金を入力してください'),
    })
    .merge(baseProgramSchema(currentProgramIds)) // Tips: 他のファイルで定義したzodのスキーマをそのまま使いたい場合は .merge を使う

// Tips: 関数型で作成したzodのスキーマから型を取得する方法 | ReturnTypeを使って定義したスキーマから型を取得する
export type RequestProgramSchemaType = z.infer<ReturnType<typeof RequestProgramSchema>>
