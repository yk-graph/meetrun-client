import { User } from '@prisma/client'

import ProgramSearchTerms from '../_components/program-search-terms'

async function fetchCreators(): Promise<User[]> {
  const res = await fetch(`${process.env.API_URL}/creators`, {
    cache: 'no-cache',
  })

  return await res.json()
}

async function ProgramSearchBox() {
  const creators = await fetchCreators()
  const creatorItems = creators.map((creator) => ({
    value: creator.id,
    label: creator.name,
  }))

  return (
    <section className="w-full py-6 p-4 border border-slate-300 rounded-lg">
      <ProgramSearchTerms creatorItems={creatorItems} />
    </section>
  )
}

export default ProgramSearchBox
