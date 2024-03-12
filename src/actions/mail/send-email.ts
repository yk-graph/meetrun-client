// [Tips] メールの送信処理の実装

import nodemailer from 'nodemailer'

// SMTPサーバの設定
const transporter = nodemailer.createTransport({
  pool: true,
  service: 'gmail',
  port: 465, // GmailのSMTPサーバのポート
  auth: {
    user: process.env.GOOGLE_MAIL_ACCOUNT!, // ユーザー名
    pass: process.env.GOOGLE_MAIL_PASSWORD!, // セキュリティ -> 2段階認証 -> アプリパスワード
  },
  maxConnections: 1,
})

// メール送信
const sendEmail = async (subject: string, body: string, sendTo: string) => {
  const mailOptions = {
    // 送信元
    from: `フルスタックチャンネル <${process.env.EMAIL}>`,
    // 送信先
    to: sendTo,
    // 件名
    subject: subject,
    // 本文
    html: body,
  }

  // メール送信
  return new Promise<void>((resolve, reject) => {
    transporter.sendMail(mailOptions, (error) => {
      if (error) {
        console.log('[SEND_EMAIL ERROR]', error)
        reject(new Error('メールの送信に失敗しました'))
      }
      resolve()
    })
  })
}

export default sendEmail
