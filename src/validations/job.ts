import * as z from 'zod'

// 本来はnumber型だが、CheckBoxのUIを採用した影響でvalueに入る値がstringになるため、string型としてバリデーションをかけている
const JobsSchema = z.object({
  jobs: z.array(z.string()),
})

export default JobsSchema
