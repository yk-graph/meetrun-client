import { Resend } from 'resend'

import { EntryEmail } from '@/components/email'
import { ADMIN_EMAILS } from '@/constants'
import { PostEntryReturnType } from '@/types'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request): Promise<Response> {
  try {
    const body = (await req.json()) as PostEntryReturnType
    const { creatorEmail } = body
    // Tips: new Set() で重複を削除する方法 | Tips: スプレッド構文で配列を展開する方法
    const sendTarget = [...new Set([...ADMIN_EMAILS, creatorEmail])]

    console.log('sendTarget>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>', sendTarget)

    // ・プログラム作成者 & 管理者 にメールを送信
    for (const to of sendTarget) {
      await resend.emails.send({
        from: 'MeetRun公式 <info@meetrun.jp>',
        to,
        subject: 'MeetRun: プログラムにエントリーがありました',
        react: EntryEmail({ body }),
      })
    }

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
