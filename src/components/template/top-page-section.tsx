import Image from 'next/image'
import Link from 'next/link'

import { ChevronsDown } from 'lucide-react'

import { EventSearch } from '@/components/search'

interface Props {
  isLogin: boolean
}

export const TopPageSection = ({ isLogin }: Props) => {
  return (
    <section className="relative h-screen w-full">
      <Image
        src="/image/common/top-main.jpg"
        alt="カバー画像"
        fill
        sizes="100%"
        priority
        className="absolute inset-0 object-cover"
      />
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute z-10 inset-0 bottom-20 m-auto h-fit w-fit flex flex-col items-center l-container">
        <h2 className="text-xl text-white text-center font-bold mb-4">さあ、今日はどこで運動しよう</h2>
        <Image src="/logo/main-logo-white.svg" alt="MeetRun" height={80} width={320} priority />

        {/* メンバー登録 */}
        {/* <div className="space-y-4 text-center">
          <p className="text-white">
            全国1000ヶ所で1万人以上が利用する
            <br />
            アウトドア運動プログラムを提供中
          </p>
          {!isLogin && <UserRegisterButton text="登録は無料！メンバー登録こちらから" />}
        </div> */}

        {/* イベント検索 */}
        <div className="mt-10 flex flex-col items-center gap-y-2">
          <h3 className="text-white font-bold">運動プログラムを探す</h3>
          <EventSearch />
        </div>
      </div>

      {/* スクロール */}
      <div className="absolute inset-x-0 bottom-4 flex flex-col items-center gap-y-2 cursor-pointer">
        <p className="text-white font-bold">近くのジムを探す</p>
        <ChevronsDown size={24} className="animate-bounce stroke-white" />
      </div>

      {/* プログラム出品者募集 */}
      <div className="absolute bottom-[1000px] sm:bottom-8 right-8 h-fit w-fit bg-white/80 border-2 border-slate-700 rounded-xl p-1">
        <div className="flex flex-col items-center justify-center h-12 w-40 rounded-t-lg text-center">
          <p className="text-xs">プログラムを提供して</p>
          <p className="text-xs">収益を得ませんか？</p>
        </div>
        <div className="flex items-center justify-center h-8 w-40 bg-slate-700 rounded-b-lg text-xs text-center text-white cursor-pointer">
          <Link href="programs/about">詳細はこちら</Link>
        </div>
      </div>
    </section>
  )
}
