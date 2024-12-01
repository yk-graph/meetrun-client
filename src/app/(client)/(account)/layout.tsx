import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MeetRun | 全国4000ヶ所突破！誰でも簡単に参加できる日本初のアウトドアフィットネスジム',
  description:
    'MeetRunは「運動のハードルを下げてすべての人を健康に」をコンセプトに、誰でも簡単に参加できる日本初のアウトドアフィットネスジムです。ランニングやウォーキング、ヨガなど、様々なプログラムを提供しています。',
}

export default function AccountLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="h-full bg-slate-300">{children}</div>
}
