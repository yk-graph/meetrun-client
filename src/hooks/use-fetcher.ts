/* eslint-disable react-hooks/rules-of-hooks */
import useSWR from 'swr'

import { GetRegisteredStationGym, GymLocation, SelectOptionType, UserType } from '@/types'

// keyはuseSWR()の第１引数で渡されたURL
async function fetcher(key: string) {
  return fetch(key).then((res) => res.json())
}

export function useFetcher() {
  // ユーザー名でユーザーを検索する
  const fetchUserByName = (name: string) => {
    const { data, error, isLoading } = useSWR<UserType[]>(`/api/users/search?name=${name}`, fetcher)
    return { users: data, error, isLoading }
  }

  // gymの位置情報を取得する
  const fetchGymLocations = () => {
    const { data, error, isLoading } = useSWR<GymLocation[]>('/api/gym-locations', fetcher)
    return { gymLocations: data, error, isLoading }
  }

  // 路線名からジムの情報を取得する
  const fetchGymStationsByLine = (lineCode: number | undefined) => {
    const { data, error, isLoading } = useSWR<GetRegisteredStationGym[]>(
      lineCode ? `/api/gyms/check/${lineCode}` : null,
      fetcher,
    )
    return { gymStations: data, error, isLoading }
  }

  // プログラム提供者の情報をセレクトボックスで表示する形式で取得する
  const fetchCreatorItems = () => {
    const { data, error, isLoading } = useSWR<UserType[]>('/api/creators', fetcher)
    const creatorItems: SelectOptionType[] = data
      ? data.map((creator) => ({ value: creator.id, label: creator.name }))
      : []
    return { creatorItems, error, isLoading }
  }

  return { fetchUserByName, fetchGymLocations, fetchGymStationsByLine, fetchCreatorItems }
}
