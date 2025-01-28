/* eslint-disable react-hooks/rules-of-hooks */
import { User } from '@prisma/client'
import useSWR from 'swr'

import { GymLocation } from '@/types'

// keyはuseSWR()の第１引数で渡されたURL
async function fetcher(key: string) {
  return fetch(key).then((res) => res.json())
}

export function useFetcher() {
  // ユーザー名でユーザーを検索する
  const fetchUserByName = (name: string) => {
    const { data, error, isLoading } = useSWR<User[]>(`/api/users?name=${name}`, fetcher)
    return { users: data, error, isLoading }
  }

  // gymの位置情報を取得する
  const fetchGymLocations = () => {
    const { data, error, isLoading } = useSWR<GymLocation[]>('/api/gym-locations', fetcher)
    return { gymLocations: data, error, isLoading }
  }

  return { fetchUserByName, fetchGymLocations }
}
