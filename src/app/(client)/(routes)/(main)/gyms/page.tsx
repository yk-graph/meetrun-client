import type { Metadata } from 'next'

import { MapContent } from '@/components/template'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://www.meetrun.jp'),
  title: 'MeetRun | ジム一覧',
  description:
    'ランニングやウォーキングなど、ミートランは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できるプログラムを提供しています。',
  keywords: ['ミートラン', 'アウトドア', '運動', 'フィットネス', 'ジム', 'ランニング'],
  openGraph: { images: '/image/common/top-main.jpg' },
}

export default async function GymsPage() {
  return (
    <div className="w-screen relative">
      <MapContent />
    </div>
  )
}
