import { Resend } from 'resend'

import { NewEntryProgramForAdmin, NewEntryProgramForUser } from '@/email'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request): Promise<Response> {
  try {
    const { userId, userName, userEmail, programId, programTitle, entryId } = await req.json()

    // エントリーしたユーザーへのメール送信
    const { error: forUserError } = await resend.emails.send({
      from: 'MeetRun公式 <onboarding@resend.dev>',
      to: [userEmail],
      subject: 'ジムプログラムのエントリーが完了しました！',
      react: NewEntryProgramForUser({ userName, programId, programTitle }),
    })

    // エントリーしたユーザーへのメール送信
    const { error: forAdminError } = await resend.emails.send({
      from: 'MeetRun公式 <onboarding@resend.dev>',
      to: ['yokokura.tatsuya@gmail.com', 'crazypapa84@gmail.com'],
      subject: 'ジムプログラムのエントリーがありました！',
      react: NewEntryProgramForAdmin({ userId, userName, programId, programTitle, entryId }),
    })

    if (forUserError || forAdminError) {
      return Response.json({ error: '[POST_ERROR] /api/new-entry-program でエラーが発生しました' }, { status: 500 })
    }

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error }, { status: 500 })
  }
}
