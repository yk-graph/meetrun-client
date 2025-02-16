import { AdminH2Heading } from '@/components/common'
import { AdminGymSearchTerms } from '@/components/template'
import { StaffIndexResponse } from '@/types'

async function fetchStaffs(): Promise<StaffIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/staffs`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function GymSearch() {
  const staffs = await fetchStaffs()
  const staffItems = staffs.map((staff) => ({
    label: staff.user.name,
    value: staff.userId,
  }))

  return (
    <section className="space-y-4">
      <AdminH2Heading title="ジム絞り込み" />
      <div className="w-full py-6 p-4 border border-stone-200 rounded-lg">
        <AdminGymSearchTerms staffItems={staffItems} />
      </div>
    </section>
  )
}

export default GymSearch
