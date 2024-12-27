import { Resend } from 'resend'

import { ActivateEmail } from '@/components/email'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request): Promise<Response> {
  try {
    const { token, mailTo } = await req.json()

    // エントリーしたユーザーへのメール送信
    await resend.emails.send({
      from: 'MeetRun公式 <info@meetrun.jp>',
      to: mailTo,
      subject: 'MeetRun: 会員登録のご案内',
      react: ActivateEmail({ token }),
    })

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
