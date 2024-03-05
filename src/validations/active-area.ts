import * as z from 'zod'

// 本来はnumber型だが、RadioBoxのUIを採用した影響でvalueに入る値がstringになるため、string型としてバリデーションをかけている
const ActiveAreaSchema = z.object({
  prefectures: z.array(z.string()).nonempty(),
  cities: z.array(z.string()).nonempty(),
})

export default ActiveAreaSchema
