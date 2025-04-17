import Link from 'next/link'

import { MapPinned } from 'lucide-react'

import { JapanMap } from '@/components/map/svg/japan-map'

async function fetchGymCounts(): Promise<number | null> {
  const res = await fetch(`${process.env.API_URL}/gyms/count`, {
    cache: 'no-store',
  })

  return res.ok ? await res.json() : null
}

async function TopGymSection() {
  const gymCounts = await fetchGymCounts()

  return (
    <div className="flex flex-col items-center gap-y-4">
      <p className="text-sm text-white text-center leading-6">
        MeetRunでは全国の公園や広場を<span className="font-hPro6">&quot;アウトドアフィットネスジム&quot;</span>
        として活用して様々なプログラムを提供しています。
        <br />
        自宅や職場の近くのジムを探して気になる運動プログラムに参加してみましょう！
      </p>
      {/* 日本地図のSVG */}
      <JapanMap />

      {gymCounts && (
        <p className="absolute inset-0 m-auto h-fit w-fit top-40 sm:top-24 text-xl text-white font-hPro6">
          全国{gymCounts < 1000 ? '1000' : gymCounts}ヵ所でジムを展開中！
        </p>
      )}

      {/* ジムの数 */}
      <Link href="/gyms" prefetch className="flex items-center gap-x-4 text-white">
        <MapPinned size={20} />
        地図からジムを探す
      </Link>
    </div>
  )
}
export default TopGymSection
