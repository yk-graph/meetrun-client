import { Heading } from '@/components/common'

interface Props {
  tagline: string
}

async function TaglineSection({ tagline }: Props) {
  return (
    <section className="relative h-fit w-full z-10 bg-stone-50 m-container pt-8 pb-4">
      <Heading tag="h2" text="ジム概要" subText="About Gym" />
      <p className="text-sm whitespace-pre-wrap">{tagline}</p>
    </section>
  )
}

export default TaglineSection
