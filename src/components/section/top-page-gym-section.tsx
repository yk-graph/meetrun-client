import { getGymCounts } from '@/actions'
import { GymCountCard } from '@/components/card'
import { Heading } from '@/components/common'

export const TopPageGymSection = async () => {
  const gymPrefecutureCount = await getGymCounts()

  return (
    <section className="py-8 sm:py-16">
      <div className="m-container mx-auto">
        <Heading
          tag="h2"
          text="MeetRunのジム"
          subText="Outdoor Fitness Gyms"
          description={
            <p className="text-sm text-slate-500">
              MeetRunでは全国の公園や広場を<span className="font-bold">&quot;アウトドアフィットネスジム&quot;</span>
              様々なプログラムを提供しています。
              <br />
              自宅や職場の近くのジムを探して気になる運動プログラムに参加してみましょう！
            </p>
          }
        />

        <div className="mb-4">
          {gymPrefecutureCount.success && (
            <div className="flex flex-wrap sm:flex-nowrap gap-4">
              {gymPrefecutureCount.data.map((gym, index) => (
                <GymCountCard key={index} prefecture={gym.name} fileName={gym.fileName} count={gym.count} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
