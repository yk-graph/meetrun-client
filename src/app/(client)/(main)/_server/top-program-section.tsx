import { ProgramIndexResponse } from '@/types'

import { ProgramSlider } from '../_components/program-slider'

async function fetchPrograms(): Promise<ProgramIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/programs`, {
    next: { revalidate: 60 },
  })

  return await res.json()
}

async function TopProgramSection() {
  const programs = await fetchPrograms()

  if (!programs || !programs.length) {
    return <p className="text-sm text-stone-500">Sorry... No programs!!</p>
  }

  return <ProgramSlider programs={programs} />
}
export default TopProgramSection
