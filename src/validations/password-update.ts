/*
  パスワード更新　　： password-update プロフィール画面からパスワードを更新する際のバリデーション
  パスワードリセット： password-reset  パスワードリセット画面からパスワードを更新する際のバリデーション
*/

import * as z from 'zod'

const PasswordUpdateSchema = z
  .object({
    currentPassword: z.string().min(1, { message: '現在のパスワードを入力してください' }),
    password: z.string().min(8, { message: '8文字以上で入力してください' }),
    confirmPassword: z.string().min(1, { message: '確認用のパスワードを入力してください' }),
  })
  .superRefine(({ currentPassword, password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        path: ['confirmPassword'],
        code: 'custom',
        message: 'パスワードが一致しません',
      })
    }
    if (currentPassword === password) {
      ctx.addIssue({
        path: ['confirmPassword'],
        code: 'custom',
        message: '現在のパスワードと同じです',
      })
    }
  })

export default PasswordUpdateSchema
