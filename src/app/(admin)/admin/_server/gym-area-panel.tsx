import { AdminPanelContainer } from '@/components/container'
import { AdminPanelRow } from '@/components/row'
import { AdminGymAreaPanelType, GymIndexResponse } from '@/types'
import { convertPrefectureCodeToName } from '@/utils'

async function fetchGyms(): Promise<GymIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/gyms?take=1000`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function GymAreaPanel() {
  const gyms = await fetchGyms()

  // 都道府県別でジムを集計
  const filteredGyms = gyms.reduce((acc, gym) => {
    if (!acc[gym.prefectureCode]) {
      acc[gym.prefectureCode] = {
        prefectureCode: gym.prefectureCode,
        total: 0,
        gyms: [],
      }
    }

    acc[gym.prefectureCode].total += 1
    acc[gym.prefectureCode].gyms.push(gym)

    return acc
  }, {} as AdminGymAreaPanelType)

  // total で降順にソート
  const sortedGyms = Object.values(filteredGyms).sort((a, b) => b.total - a.total)

  // ジムの総数
  const totalGyms = gyms.length || 0

  return (
    <AdminPanelContainer title={`現在の登録ジム ${totalGyms}ヶ所`}>
      <div className="space-y-2">
        {sortedGyms.map((gym) => (
          <AdminPanelRow
            key={gym.prefectureCode}
            title={convertPrefectureCodeToName(gym.prefectureCode) as string}
            result={`${gym.total}ヶ所`}
            href={`/admin/gyms?prefectureCode=${gym.prefectureCode}`}
          />
        ))}
      </div>
    </AdminPanelContainer>
  )
}

export default GymAreaPanel
