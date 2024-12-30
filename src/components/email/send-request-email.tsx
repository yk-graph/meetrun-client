import { Body, Container, Head, Hr, Html, Img, Link, Text } from '@react-email/components'

interface Props {
  senderId: string
  senderName: string
  receiverId: string
  receiverName: string
}

const baseUrl =
  process.env.NODE_ENV === 'development' ? process.env.NEXT_PUBLIC_APP_URL! : process.env.NEXT_PUBLIC_DOMAIN_URL!

export const SendRequestEmail = ({ senderId, senderName, receiverId, receiverName }: Props) => (
  <Html>
    <Head />
    <Body style={main}>
      <Container style={container}>
        <Link href={baseUrl}>
          <Img src={`${baseUrl}/logo/meetrun-logo.png`} width="145" height="24" alt="MeetRun" style={logo} />
        </Link>
        <Text style={paragraph}>
          ランニングマッチのリクエストがありました。
          <br />
          ※ユーザー同士でのメッセージ機能はまだ作っていません！
          <br />
          そのため、ユーザーに対して特に通知等は行っていません。
        </Text>
        <Text style={paragraph}>
          リクエストしたユーザー : <Link href={`${baseUrl}/users/${senderId}`}>{senderName}さん</Link>
        </Text>
        <Text style={paragraph}>
          リクエストを受け取ったユーザー : <Link href={`${baseUrl}/users/${receiverId}`}>{receiverName}さん</Link>
        </Text>
        <Hr style={hr} />
        <Text style={footer}>MeetRun All rights reserved.</Text>
      </Container>
    </Body>
  </Html>
)

const main = {
  backgroundColor: '#ffffff',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
}

const container = {
  margin: '0 auto',
  padding: '20px 0 48px',
}

const logo = {
  margin: '0 auto 24px',
}

const paragraph = {
  fontSize: '16px',
  lineHeight: '26px',
}

const btnContainer = {
  textAlign: 'center' as const,
}

const button = {
  backgroundColor: '#3E5763',
  borderRadius: '4px',
  color: '#fff',
  fontSize: '16px',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'block',
  padding: '12px',
}

const hr = {
  borderColor: '#cccccc',
  margin: '20px 0',
}

const footer = {
  color: '#8898aa',
  fontSize: '12px',
}
