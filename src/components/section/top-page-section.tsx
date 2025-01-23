import Image from 'next/image'

import { OpenEventSearchButton, SectionScrollButton } from '@/components/action'

export const TopPageSection = () => {
  return (
    <section className="relative h-svh w-full">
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

        <div className="mt-10 flex flex-col items-center">
          <OpenEventSearchButton />
        </div>
      </div>

      {/* スクロール */}
      <SectionScrollButton label="what is MeetRun?" target="about" />
    </section>
  )
}
