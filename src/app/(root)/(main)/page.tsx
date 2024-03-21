import { FirstViewSection, PostIndexSection } from './_sections'

export default async function TopPage() {
  return (
    <>
      <FirstViewSection />
      <div className="relative top-[440px] md:top-[360px]">
        <PostIndexSection />
      </div>
    </>
  )
}
