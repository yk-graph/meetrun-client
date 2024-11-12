import { z } from 'zod'

// パスワードの基本ルール
const passwordRegex = {
  minLength: 8,
  hasUpperCase: /[A-Z]/,
  hasLowerCase: /[a-z]/,
  hasNumber: /[0-9]/,
}

// パスワード用のスキーマ
const passwordSchema = z
  .string()
  .min(passwordRegex.minLength, `パスワードは${passwordRegex.minLength}文字以上である必要があります`)
  .regex(passwordRegex.hasUpperCase, 'パスワードは少なくとも1つの大文字を含む必要があります')
  .regex(passwordRegex.hasLowerCase, 'パスワードは少なくとも1つの小文字を含む必要があります')
  .regex(passwordRegex.hasNumber, 'パスワードは少なくとも1つの数字を含む必要があります')

// パスワード確認用のスキーマ
export const passwordWithConfirmationSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'パスワードが一致しません',
    path: ['confirmPassword'], // エラーメッセージをconfirmPassword項目に表示
  })
