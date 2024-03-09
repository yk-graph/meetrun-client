import { FirstSection } from '@/components/section'

export default function ContentsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FirstSection title="MeetRun恵比寿" imageUrl="/images/cover/image-2.jpg" />
      <div className="pt-24 px-16 relative">{children}</div>
    </>
  )
}
