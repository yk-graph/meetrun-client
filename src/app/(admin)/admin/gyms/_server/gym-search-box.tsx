import { StaffIndexResponse } from '@/types'

import GymSearchTerms from '../_components/gym-search-terms'

async function fetchStaffs(): Promise<StaffIndexResponse[]> {
  const data = await fetch(`${process.env.API_URL}/staffs`, {
    cache: 'no-cache',
  })

  return await data.json()
}

async function GymSearchBox() {
  const staffs = await fetchStaffs()
  const staffItems = staffs.map((staff) => ({
    label: staff.user.name,
    value: staff.userId,
  }))

  return (
    <div className="w-full py-6 p-4 border border-slate-300 rounded-lg">
      <div className="flex flex-col gap-y-8">
        <GymSearchTerms staffItems={staffItems} />
      </div>
    </div>
  )
}

export default GymSearchBox
