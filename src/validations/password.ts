import { z } from 'zod'

// パスワードの基本ルール
const passwordRegex = {
  minLength: 8,
  maxLength: 20,
  hasUpperCase: /[A-Z]/,
  hasLowerCase: /[a-z]/,
  hasNumber: /[0-9]/,
}

// パスワード用のスキーマ
export const passwordSchema = z
  .string()
  .min(passwordRegex.minLength, `パスワードは${passwordRegex.minLength}文字以上である必要があります`)
  .max(passwordRegex.maxLength, `パスワードは${passwordRegex.maxLength}文字以内で入力してください`)
  .regex(passwordRegex.hasUpperCase, 'パスワードは少なくとも1つの大文字を含む必要があります')
  .regex(passwordRegex.hasLowerCase, 'パスワードは少なくとも1つの小文字を含む必要があります')
  .regex(passwordRegex.hasNumber, 'パスワードは少なくとも1つの数字を含む必要があります')
