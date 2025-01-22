import { getCurrentUser, getPrograms } from '@/actions'

export default async function AdminPage() {
  const currentUser = await getCurrentUser()
  const fetchPrograms = await getPrograms().then((res) => res.data)

  // プログラムが存在する場合はカテゴリーごとにソートして表示させる
  const programs = fetchPrograms ? fetchPrograms.sort((a, b) => (a.category < b.category ? 1 : -1)) : []

  return <>Admin</>
}
