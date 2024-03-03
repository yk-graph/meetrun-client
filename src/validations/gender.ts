import * as z from 'zod'

// 本来はnumber型だが、RadioBoxのUIを採用した影響でvalueに入る値がstringになるため、string型としてバリデーションをかけている
const GenderSchema = z.object({
  gender: z.string(),
})

export default GenderSchema
