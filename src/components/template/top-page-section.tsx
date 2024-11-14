import Image from 'next/image'

import { EventSearch } from '@/components/search'

export const TopPageSection = () => {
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
      <div className="absolute z-10 inset-0 bottom-20 m-auto h-fit w-fit flex flex-col items-center gap-y-4 px-4 md:px-10">
        <h2 className="text-xl sm:text-2xl text-white text-center font-bold">さあ、今日はどこで運動しよう</h2>
        <Image src="/logo/main-logo-white.svg" alt="MeetRun" height={80} width={320} priority />
        <div className="mt-10">
          <EventSearch />
        </div>
      </div>
    </section>
  )
}
