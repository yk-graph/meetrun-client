import { Resend } from 'resend'

import { NewMatchRequestForAdmin, NewMatchRequestForUser } from '@/email'
import { ADMIN_EMAILS } from '@/constants'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request): Promise<Response> {
  try {
    const { senderId, senderName, receiverId, receiverName, receiverEmail } = await req.json()

    // リクエストを受け取ったユーザーへのメール送信
    await resend.emails.send({
      from: 'MeetRun公式 <onboarding@resend.dev>',
      to: [receiverEmail],
      subject: '一緒に運動したいとリクエストを受け取りました！',
      react: NewMatchRequestForUser({ senderId, senderName, receiverName }),
    })

    // 管理者へのメール送信
    for (const to of ADMIN_EMAILS) {
      await resend.emails.send({
        from: 'MeetRun公式 <info@meetrun.jp>',
        to,
        subject: '一緒に運動したいとリクエストがありました！',
        react: NewMatchRequestForAdmin({ senderId, senderName, receiverId, receiverName }),
      })
    }

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
