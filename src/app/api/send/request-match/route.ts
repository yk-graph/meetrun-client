import { Resend } from 'resend'

import { SendRequestEmail } from '@/components/email'
import { ADMIN_EMAILS } from '@/constants'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request): Promise<Response> {
  try {
    const { senderId, senderName, receiverId, receiverName } = await req.json()

    // ToDo : 本来は 1.MatchesTableにレコードを追加 2. senderId(リクエストした側)とreceiverId(リクエスト受け取った側)に対してメールを送信 する *今はテスト実装のためADMINのメールアドレスに送信
    for (const to of ADMIN_EMAILS) {
      await resend.emails.send({
        from: 'MeetRun公式 <info@meetrun.jp>',
        to,
        subject: 'MeetRun: 新しいマッチングリクエストがありました',
        react: SendRequestEmail({
          senderId,
          senderName,
          receiverId,
          receiverName,
        }),
      })
    }

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
