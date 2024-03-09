// [Tips] メールの送信処理の実装

import nodemailer from 'nodemailer'

// SMTPサーバの設定
const transporter = nodemailer.createTransport({
  pool: true,
  service: 'gmail',
  port: 465, // GmailのSMTPサーバのポート
  auth: {
    user: process.env.EMAIL!,
    pass: process.env.EMAIL_PASSWORD!,
  },
  maxConnections: 1,
})
