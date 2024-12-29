import { Body, Button, Container, Head, Hr, Html, Img, Link, Section, Text } from '@react-email/components'

import { PostEntryReturnType } from '@/types'

interface Props {
  body: PostEntryReturnType
}

const baseUrl =
  process.env.NODE_ENV === 'development' ? process.env.NEXT_PUBLIC_APP_URL! : process.env.NEXT_PUBLIC_DOMAIN_URL!

export const EntryEmail = ({ body }: Props) => (
  <Html>
    <Head />
    <Body style={main}>
      <Container style={container}>
        <Link href={baseUrl}>
          <Img src={`${baseUrl}/logo/meetrun-logo.png`} width="145" height="24" alt="MeetRun" style={logo} />
        </Link>
        <Text style={paragraph}>プログラムにエントリーがありました！</Text>
        <Text style={paragraph}>
          エントリー : <Link href={`${baseUrl}/users/${body.userId}`}>{body.userName}さん</Link>
          <br />
          プログラム : {body.programTitle} @MeetRun{body.gymName}
          <br />
          開始日時 : {body.startAtString}
        </Text>
        <Section style={btnContainer}>
          <Button style={button} href={`${baseUrl}/gyms/${body.gymId}/${body.programId}/${body.calenderCode}`}>
            プログラムページ
          </Button>
        </Section>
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
