import { Heading } from '@/components/common'

interface Props {
  tagline: string
}

async function TaglineSection({ tagline }: Props) {
  return (
    <section>
      <Heading tag="h2" text="ジム概要" subText="About Gym" />
      <p className="whitespace-pre-wrap">{tagline}</p>
    </section>
  )
}

export default TaglineSection
