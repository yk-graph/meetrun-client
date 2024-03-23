/**
 * 引数にemailを受け取って
 * ・PasswordResetTokenテーブルにemailに紐づくTokenが既に存在していれば削除する
 * ・passwordReset用のTokenを生成して、emailと有効期限とともにPasswordResetTokenテーブルに保存する
 * @type {string}
 * @returns {string}
 */

import crypto from 'crypto'

import { getPasswordResetTokenByEmail } from '@/services/token'
import { db } from '@/lib/db'

const generatePasswordResetToken = async (email: string) => {
  // tokenが既に存在していれば削除する
  const existingToken = await getPasswordResetTokenByEmail(email)
  if (existingToken) {
    await db.passwordResetToken.delete({
      where: {
        id: existingToken.id,
      },
    })
  }

  // トークンの作成
  const token = crypto.randomBytes(32).toString('hex')
  // トークンの有効期限の作成
  const expires = new Date(new Date().getTime() + 3600 * 1000)

  const passwordResetToken = await db.passwordResetToken.create({
    data: {
      email,
      token,
      expires,
    },
  })

  return passwordResetToken
}

export default generatePasswordResetToken
