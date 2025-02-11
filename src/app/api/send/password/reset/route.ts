import { Resend } from 'resend'

import { PasswordResetEmail } from '@/components/email'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request): Promise<Response> {
  try {
    const { token, mailTo } = await req.json()

    // エントリーしたユーザーへのメール送信
    await resend.emails.send({
      from: 'MeetRun公式 <info@meetrun.jp>',
      to: mailTo,
      subject: 'MeetRun: パスワード再設定',
      react: PasswordResetEmail(token),
    })

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
