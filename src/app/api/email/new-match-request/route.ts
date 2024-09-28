import { Resend } from 'resend'

import { NewMatchRequestForAdmin, NewMatchRequestForUser } from '@/email'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request): Promise<Response> {
  try {
    const { senderId, senderName, receiverId, receiverName, receiverEmail } = await req.json()

    // リクエストを受け取ったユーザーへのメール送信
    const { error: forUserError } = await resend.emails.send({
      from: 'MeetRun公式 <onboarding@resend.dev>',
      to: [receiverEmail],
      subject: '一緒に運動したいとリクエストを受け取りました！',
      react: NewMatchRequestForUser({ senderId, senderName, receiverName }),
    })

    // 管理者へのメール送信
    const { error: forAdminError } = await resend.emails.send({
      from: 'MeetRun公式 <onboarding@resend.dev>',
      to: ['yokokura.tatsuya@gmail.com', 'crazypapa84@gmail.com'],
      subject: '一緒に運動したいとリクエストがありました！',
      react: NewMatchRequestForAdmin({ senderId, senderName, receiverId, receiverName }),
    })

    if (forUserError || forAdminError) {
      return Response.json({ error: '[POST_ERROR] /api/new-match-request でエラーが発生しました' }, { status: 500 })
    }

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
