import { sendEmail } from '@/actions/mail'

interface SendPasswordForgetProps {
  email: string
  token: string
}

// パスワード再設定メール送信
const SendPasswordForget = async ({ email, token }: SendPasswordForgetProps) => {
  // パスワード再設定リンク
  const resetPasswordLink = `${process.env.APP_URL}/password-reset?token=${token}`
  // 件名
  const subject = 'パスワード再設定のご案内'
  // 本文
  const body = `
    <div>
      <p>
        ご利用ありがとうございます。<br />
        あなたのアカウントでパスワード再設定のリクエストがありました。
      </p>

      <p><a href="${resetPasswordLink}">パスワードの再設定を行う</a></p>

      <p>このリンクの有効期限は24時間です。</p>
      <p>このメールに覚えのない場合は、このメールを無視するか削除して頂ますようお願いします。</p>
    </div>
  `

  // メール送信
  try {
    await sendEmail(subject, body, email)
  } catch (error) {
    console.error('[SEND_PASSWORD_FORGET ERROR]', error)
    throw new Error('メールの送信に失敗しました')
  }
}

export default SendPasswordForget
