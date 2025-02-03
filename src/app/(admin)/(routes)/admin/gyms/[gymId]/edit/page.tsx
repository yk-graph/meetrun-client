import GymContents from './_server/gym-contents'
import UpdateGymSection from './_server/update-gym-section'

export default async function AdminGymUpdatePage({ params }: { params: { gymId: string } }) {
  return (
    <section className="space-y-8">
      <GymContents gymId={params.gymId} />
      <UpdateGymSection gymId={params.gymId} />
    </section>
  )
}
