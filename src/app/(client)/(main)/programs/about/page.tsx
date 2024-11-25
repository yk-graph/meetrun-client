import { Metadata } from 'next'
import Link from 'next/link'

import { Handshake, PartyPopper } from 'lucide-react'

import { UserRegisterButton } from '@/components/action'
import { ProgramAboutCard } from '@/components/card'
import { AccordionMenu, Heading } from '@/components/common'
import { PageContainer } from '@/components/container'
import { MainPageContent } from '@/components/template'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'MeetRun | プログラム作成について',
  description:
    'MeetRunではアカウントがあれば自分のプログラムを作成して提供することができます。プログラムを提供して、ご自身の運動経験を共有してみましょう！',
}

const qaData = [
  {
    label: 'プログラムを作成するにはどうすればいいですか？',
    content:
      'アカウントを作成し、プログラムの種類を選択してください。必要項目を入力してプログラムを作成することができます。',
  },
  {
    label: 'プログラムの種類は何がありますか？',
    content: '定期開催プログラム、リクエストプログラム、スポットプログラムの3種類があります。',
  },
  {
    label: 'プログラムを公開するにはどうすればいいですか？',
    content:
      'プログラムを作成し、必要項目を入力してください。公開ボタンを押すことでMeetRunのページ内でプログラムが公開されます。',
  },
]

export default function ProgramsAboutPage() {
  return (
    <PageContainer
      containersize="sm"
      topContent={
        <MainPageContent
          coverImage="/image/common/fitness-2.jpg"
          title="プログラム作成について"
          tagline="MeetRunでプログラムを作成して提供する方法"
        />
      }
    >
      <section>
        <Heading tag="h2" text="プログラムを作成する5ステップ" subText="How To Create Program" />
        <div className="space-y-8">
          <ProgramAboutCard
            step={1}
            title="アカウントを作成する"
            description="MeetRunでアカウント登録がされているメンバーは手数料なしでプログラムを作成することができます。"
          >
            <UserRegisterButton text="アカウント作成" />
          </ProgramAboutCard>

          <ProgramAboutCard
            step={2}
            title="活動する場所（ジム）を選択する"
            description="プログラムを実施する場所をMeetRunのジムから選択してください。"
          >
            <Button size={'sm'}>
              <Link href="/#gym-map">ジムを探す</Link>
            </Button>
          </ProgramAboutCard>

          <ProgramAboutCard
            step={3}
            title="プログラムの種類を選択する"
            description="プログラムの種類は3つあります。いずれかを選択してください。"
          >
            <ul className="py-2 space-y-4">
              <li className="w-full p-2 bg-slate-100 rounded-md space-y-2 text-sm">
                <h4 className="font-bold">定期開催プログラム</h4>
                <p>「毎週〇曜日の〇〇時から」のように、週次で開催日程を設定できるプログラムです。</p>
              </li>
              <li className="w-full p-2 bg-slate-200 rounded-md space-y-2 text-sm">
                <h4 className="font-bold">リクエストプログラム</h4>
                <p>
                  日程を決めずプログラムを作成し、エントリーがあった場合にユーザーとメッセージをして日程を設定するプログラムです。
                </p>
              </li>
              <li className="w-full p-2 bg-slate-300 rounded-md space-y-2 text-sm">
                <h4 className="font-bold">スポットプログラム</h4>
                <p>開催日程を設定してエントリーを募集するプログラムです。</p>
              </li>
            </ul>
          </ProgramAboutCard>

          <ProgramAboutCard
            step={4}
            title="カテゴリーを選択する"
            description="プログラムを作成する上で必要な項目を入力してください。"
          >
            <Button size={'sm'}>
              <Link href="/programs">カテゴリーを見る</Link>
            </Button>
          </ProgramAboutCard>

          <ProgramAboutCard
            step={5}
            title="必要項目を入力する"
            description="上記の他に、プログラムを作成する上で必要な項目を入力してください。"
          />

          <div className="w-full space-y-2">
            <div className="flex gap-x-4 justify-center items-center">
              <PartyPopper size={60} className="-rotate-90" />
              <Handshake size={80} />
              <PartyPopper size={60} />
            </div>
            <p className="text-center">
              おめでとうございます！
              <br />
              「プログラムを公開する」でMeetRunのページ内でプログラムが公開されます！
            </p>
          </div>
        </div>
      </section>

      <section>
        <Heading tag="h2" text="プログラム作成のQ&A" subText="Q & A" />
        <AccordionMenu data={qaData} />
      </section>
    </PageContainer>
  )
}
