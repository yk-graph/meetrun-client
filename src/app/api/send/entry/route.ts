import { Resend } from 'resend'

import { EntryEmail } from '@/components/email'
import { ADMIN_EMAILS } from '@/constants'
import { PostEntryReturnType } from '@/types'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request): Promise<Response> {
  try {
    const body = (await req.json()) as PostEntryReturnType

    // エントリーしたユーザーへのメール送信
    for (const semdTo of ADMIN_EMAILS) {
      await resend.emails.send({
        from: 'MeetRun公式 <info@meetrun.jp>',
        to: semdTo,
        subject: 'MeetRun: プログラムにエントリーがありました',
        react: EntryEmail({ body }),
      })
    }

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
