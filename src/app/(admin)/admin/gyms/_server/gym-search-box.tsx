import { AdminGymSearchTerms } from '@/components/template'
import { StaffIndexResponse } from '@/types'

async function fetchStaffs(): Promise<StaffIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/staffs`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function GymSearchBox() {
  const staffs = await fetchStaffs()
  const staffItems = staffs.map((staff) => ({
    label: staff.user.name,
    value: staff.userId,
  }))

  return (
    <section className="w-full py-6 p-4 border border-stone-200 rounded-lg">
      <AdminGymSearchTerms staffItems={staffItems} />
    </section>
  )
}

export default GymSearchBox
