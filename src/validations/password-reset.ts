/*
  [Tips] バリデーションのエラーメッセージをカスタマイズする方法
         superRefineを使って入力された値を比較してエラーメッセージを追加することが可能
         参考：https://zenn.dev/nyatinte/articles/ade85843d6d460
*/

import * as z from 'zod'

const PasswordResetSchema = z
  .object({
    password: z.string().min(8, { message: '8文字以上で入力してください' }),
    confirmPassword: z.string().min(1, { message: '確認用のパスワードを入力してください' }),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        path: ['confirmPassword'],
        code: 'custom',
        message: 'パスワードが一致しません',
      })
    }
  })

export default PasswordResetSchema
