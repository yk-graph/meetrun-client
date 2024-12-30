import { Resend } from 'resend'

import { NewChatEmail } from '@/components/email'
import { ADMIN_EMAILS } from '@/constants'
import { NewChatMessageType } from '@/types'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request): Promise<Response> {
  try {
    const body = (await req.json()) as NewChatMessageType
    const { targetEmails } = body
    // Tips: new Set() で重複を削除する方法 | Tips: スプレッド構文で配列を展開する方法
    const sendTarget = [...new Set([...ADMIN_EMAILS, ...targetEmails])]

    // ・プログラム作成者 & プログラムの参加者すべて にメールを送信
    for (const to of sendTarget) {
      await resend.emails.send({
        from: 'MeetRun公式 <info@meetrun.jp>',
        to,
        subject: 'MeetRun: 参加中のプログラムにメッセージがありました',
        react: NewChatEmail({ body }),
      })
    }

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
