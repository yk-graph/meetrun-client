import type { Metadata } from 'next'
import Image from 'next/image'

import { Heading } from '@/components/common'
import { OpenModalButton } from '@/components/action'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://www.meetrun.jp'),
  title: 'MeetRun | 全国1400ヵ所突破！誰でも簡単に参加できる日本初のアウトドアフィットネスジム',
  description:
    'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
  keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
  openGraph: { images: '/image/common/top-main.jpg' },
}

export default async function TopPage() {
  return (
    <>
      {/* 背景の画像を固定 */}
      <div className="fixed h-full w-full overflow-hidden z-10">
        <Image src="/image/common/top-main.jpg" alt="カバー画像" fill sizes="100%" priority className="object-cover" />
      </div>

      {/* FirstView */}
      <section className="relative h-svh w-full">
        <div className="absolute z-10 inset-0 bg-black/25" />
        <div className="absolute z-10 inset-0 bottom-20 m-auto h-fit w-fit flex flex-col items-center l-container">
          <h2 className="text-xl text-white text-center font-bold mb-4">さあ、今日はどこで運動しよう</h2>
          <Image src="/logo/main-logo-white.svg" alt="MeetRun" height={80} width={320} priority />
          <OpenModalButton label="プログラムを探す" variant={'transparent'} modalKey="contents" className="mt-8" />
        </div>
      </section>

      {/* program */}
      <section className="relative h-fit w-full z-10 bg-stone-50 l-container py-8">
        <Heading tag="h3" text="プログラム" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <Image
              src="/image/common/program-1.jpg"
              alt="プログラム1"
              height={200}
              width={300}
              className="rounded-lg"
            />
            <p className="text-center text-lg font-bold mt-4">ランニング</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <Image
              src="/image/common/program-2.jpg"
              alt="プログラム2"
              height={200}
              width={300}
              className="rounded-lg"
            />
            <p className="text-center text-lg font-bold mt-4">ウォーキング</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <Image
              src="/image/common/program-3.jpg"
              alt="プログラム3"
              height={200}
              width={300}
              className="rounded-lg"
            />
            <p className="text-center text-lg font-bold mt-4">ヨガ</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="relative h-[480px] w-full">
        <div className="absolute z-10 inset-0 bg-black/25" />
        <div className="absolute z-10 inset-0 m-auto h-fit w-fit flex flex-col items-center l-container gap-y-1">
          <p className="text-lg text-white text-center font-hPro6">About MeetRun</p>
          <div className="h-[1px] w-20 bg-white" />
          <p className="text-sm text-white text-center leading-6">
            MeetRunはスポーツが好きで日頃スポーツする方には一緒にスポーツする仲間、新たなスポーツとの出会いを。
            <br />
            スポーツが苦手でスポーツを遠ざけていた方には楽しいスポーツプログラムを。
            <br />
            新たなスポーツ、仲間と出会え、スポーツが楽しくなる。 そのためにMeetRunは存在しています。
            <br />
            地球環境に一切負荷のかけないフィットネスサービスを提供し 人も地球も美しくを実現して参ります。
          </p>
        </div>
      </section>
    </>
  )
}
