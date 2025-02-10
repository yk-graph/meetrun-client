import { type ContentIndexResponse } from '@/types'

async function fetchContents(programId: string): Promise<ContentIndexResponse[] | null> {
  const res = await fetch(`${process.env.API_URL}/contents?programId=${programId}`, {
    cache: 'no-store',
  })
  return res.ok ? await res.json() : null
}

async function ContentsCount({ programId }: { programId: string }) {
  const contents = await fetchContents(programId)

  if (!contents) {
    return null
  }

  const contentsCount = contents.length

  return (
    <p className="text-sm text-white text-center leading-6">
      現在 {contentsCount} 件のジムでプログラムを提供しています
      <br />
      お近くのジムを探してみましょう
    </p>
  )
}

export default ContentsCount
