import * as z from 'zod'

// 本来はnumber型だが、RadioBoxのUIを採用した影響でvalueに入る値がstringになるため、string型としてバリデーションをかけている
const ProfileSchema = z.object({
  profile: z.string().max(400, {
    message: '400文字以内で入力してください',
  }),
})

export default ProfileSchema
