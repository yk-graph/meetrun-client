import { Resend } from 'resend'

import { NewEntryProgramForAdmin } from '@/email'
import { ADMIN_EMAILS } from '@/constants'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request): Promise<Response> {
  try {
    const { userId, userName, programId, programTitle, entryId } = await req.json()

    // エントリーしたユーザーへのメール送信
    for (const to of ADMIN_EMAILS) {
      await resend.emails.send({
        from: 'MeetRun公式 <info@meetrun.jp>',
        to,
        subject: 'ジムプログラムのエントリーがありました！',
        react: NewEntryProgramForAdmin({ userId, userName, programId, programTitle, entryId }),
      })
    }

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
