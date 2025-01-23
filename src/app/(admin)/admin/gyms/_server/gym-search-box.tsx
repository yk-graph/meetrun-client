import { getPrograms, getStaffs } from '@/actions'
import GymSearchTerms from '../_components/gym-search-terms'

async function GymSearchBox() {
  const staffItems = await getStaffs().then((res) => (res.success && res.data ? res.data : []))
  const programItems = await getPrograms().then((res) =>
    res.success && res.data ? res.data.map((program) => ({ label: program.title, value: program.id })) : [],
  )

  return (
    <div className="w-full py-6 p-4 border border-slate-300 rounded-lg">
      <div className="flex flex-col gap-y-8">
        <GymSearchTerms staffItems={staffItems} programItems={programItems} />
      </div>
    </div>
  )
}

export default GymSearchBox
