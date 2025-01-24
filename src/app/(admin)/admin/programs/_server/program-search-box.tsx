import { getCreators } from '@/actions'
import ProgramSearchTerms from '../_components/program-search-terms'

async function ProgramSearchBox() {
  const creators = await getCreators().then((res) => (res.success && res.data ? res.data : []))

  return (
    <div className="w-full py-6 p-4 border border-slate-300 rounded-lg">
      <div className="flex flex-col gap-y-8">
        <ProgramSearchTerms creatorItems={creators} />
      </div>
    </div>
  )
}

export default ProgramSearchBox
