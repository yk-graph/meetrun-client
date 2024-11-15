import Image from 'next/image'

import { ChevronsDown } from 'lucide-react'

import { UserRegisterButton } from '@/components/action'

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
      <div className="absolute z-10 inset-0 bottom-20 m-auto h-fit w-fit flex flex-col items-center gap-y-4 l-container">
        <h2 className="text-xl text-white text-center font-bold">さあ、今日はどこで運動しよう</h2>
        <Image src="/logo/main-logo-white.svg" alt="MeetRun" height={80} width={320} priority />
        <div className="mt-6 space-y-6 text-center">
          {/* <EventSearch /> */}
          <p className="text-white">
            全国4000ヶ所で1万人以上が利用する
            <br />
            アウトドア運動プログラムを提供中
          </p>
          {!isLogin && <UserRegisterButton text="登録は無料！メンバー登録こちらから" />}
          <div className="flex flex-col items-center gap-y-2 cursor-pointer">
            <p className="text-white font-bold">近くのジムを探す</p>
            <ChevronsDown size={24} className="animate-bounce stroke-white" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-[1000px] sm:bottom-8 right-8 h-fit w-fit bg-white/80 border-2 border-slate-700 rounded-xl p-1">
        <div className="flex flex-col items-center justify-center h-12 w-40 rounded-t-lg text-center">
          <p className="text-xs">プログラムを提供して</p>
          <p className="text-xs">収益を得ませんか？</p>
        </div>
        <div className="flex items-center justify-center h-8 w-40 bg-slate-700 rounded-b-lg text-xs text-center text-white cursor-pointer">
          お問い合わせ
        </div>
      </div>
    </section>
  )
}
