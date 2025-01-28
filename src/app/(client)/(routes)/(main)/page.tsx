import type { Metadata } from 'next'
import Link from 'next/link'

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
    <div className="h-screen w-full flex flex-col items-center justify-center gap-y-4 bg-slate-300">
      <p>現在再構築中</p>
      <Link href="/admin">Go To Admin</Link>
      <Link href="/gyms">Go To Gym Map</Link>
    </div>
  )
}
