import * as z from 'zod'

// 本来はnumber型だが、RadioBoxのUIを採用した影響でvalueに入る値がstringになるため、string型としてバリデーションをかけている
const AgeSchema = z.object({
  age: z.string(),
})

export default AgeSchema
