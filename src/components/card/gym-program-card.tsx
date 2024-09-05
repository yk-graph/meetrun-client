import Image from 'next/image'
import { Gym } from '@prisma/client'

import { GymProgramEntryButton } from '@/components/action-button'

interface GymProgramCardProps {
  gym: Gym
  isLogin: boolean
  isRequesting: boolean
}

export const GymProgramCard = ({ gym, isLogin, isRequesting }: GymProgramCardProps) => {
  return (
    <div className="flex flex-col h-fit w-full bg-white rounded-lg shadow-lg sm:flex-row">
      <div className="relative h-32 sm:h-auto w-full sm:w-56 rounded-t-lg sm:rounded-none sm:rounded-l-lg">
        <Image
          src="/images/common/gyms-main.jpg"
          alt="ジムプログラム画像"
          fill
          sizes="100%"
          priority={true}
          className="object-cover rounded-t-lg sm:rounded-none sm:rounded-l-lg"
        />
        <div className="absolute inset-0 bg-black/25 sm:rounded-none sm:rounded-l-lg" />
        <h3 className="absolute inset-0 h-fit w-fit m-auto text-white text-center font-bold leading-6 px-2">
          毎日開催！平日6時からランニングを楽しもう！
        </h3>
        <p className="absolute bottom-1 h-fit w-full text-xs text-white text-center font-bold px-2">
          初回無料 | 2回目以降は1000円
        </p>
      </div>

      <div className="flex flex-col gap-y-4 flex-1 p-4">
        <div className="space-y-1">
          <h3 className="text-sm font-bold">全ジム共通のランニングプログラム！</h3>
          <p className="text-sm text-slate-500 leading-6">
            約30分ランニング系種目 約15分自重系トレーニング
            <br />
            朝6時に集合して7時には解散
          </p>
          <p className="text-sm text-yellow-700">参加リクエスト後に公式LINEより日程等の調整を行います</p>
        </div>
        <GymProgramEntryButton gym={gym} isLogin={isLogin} isRequesting={isRequesting} />
      </div>
    </div>
  )
}
