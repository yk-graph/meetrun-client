import * as z from 'zod'

import { baseProgramSchema } from './base-program'

// Tips: バリデーションスキーマに引数を渡して動的にバリデーションを変更するテクニック
export const RequestProgramSchema = (currentProgramIds: string[]) => baseProgramSchema(currentProgramIds)

// Tips: 関数型で作成したzodのスキーマから型を取得する方法 | ReturnTypeを使って定義したスキーマから型を取得する
export type RequestProgramSchemaType = z.infer<ReturnType<typeof RequestProgramSchema>>
