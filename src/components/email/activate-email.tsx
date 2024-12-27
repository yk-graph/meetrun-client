import { Body, Button, Container, Head, Hr, Html, Img, Preview, Section, Text } from '@react-email/components'
import * as React from 'react'

interface Props {
  token: string
}

const baseUrl =
  process.env.NODE_ENV === 'development' ? process.env.NEXT_PUBLIC_APP_URL! : process.env.NEXT_PUBLIC_DOMAIN_URL!

export const ActivateEmail = ({ token }: Props) => (
  <Html>
    <Head />
    <Preview>MeetRunへようこそ！</Preview>
    <Body style={main}>
      <Container style={container}>
        <Img src={`${baseUrl}/logo/main-logo.svg`} width="145" height="24" alt="MeetRun" style={logo} />
        <Text style={paragraph}>
          MeetRunへのご登録ありがとうございます！
          <br />
          以下のボタンをクリックして、ユーザー情報を入力すると会員登録が完了となります。
        </Text>
        <Text style={paragraph}>
          24時間以内にユーザー情報を入力していただけない場合、登録が無効となりますのでご注意ください。
        </Text>
        <Section style={btnContainer}>
          <Button style={button} href={`${baseUrl}/activate?token=${token}`}>
            ユーザー情報を入力する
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
  margin: '0 auto',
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
  borderRadius: '3px',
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
