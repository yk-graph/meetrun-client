import { getGymEntries } from '@/actions/gyms'
import { Heading } from '@/app/(admin)/_components/common'
import { PageContainer, TableContainerWithHeader } from '@/app/(admin)/_components/container'
import { GymEntryRow, TableHead } from '@/app/(admin)/_components/table'
import { TABLE_DATA_WIDTH_CHANGE_STATUS, TABLE_DATA_WIDTH_START_DATE, TABLE_DATA_WIDTH_STATUS } from '@/constants'

const items = [
  { label: 'ステータス', width: TABLE_DATA_WIDTH_STATUS },
  { label: '開催日', width: TABLE_DATA_WIDTH_START_DATE },
  { label: 'ジム名' },
  { label: 'エントリーユーザー' },
  { label: '', width: TABLE_DATA_WIDTH_CHANGE_STATUS },
]

const AdminEntriesPage = async () => {
  const gymEntries = await getGymEntries()

  if (!gymEntries) {
    return null
  }

  return (
    <PageContainer>
      <Heading
        title="ジムのプログラムのエントリー"
        tag="h1"
        description={`1. FBのグループでユーザーとコンタクトを取る\n2. ユーザーと開催日を決める\n3. ステータス変更ボタンから日程とステータスを変更して更新する`}
      />

      <section className="flex-1">
        {gymEntries ? (
          <TableContainerWithHeader tableHead={<TableHead headerItems={items} />}>
            {gymEntries.map((entry) => (
              <GymEntryRow key={entry.id} entry={entry} />
            ))}
          </TableContainerWithHeader>
        ) : (
          <p className="text-sm text-slate-500">... 該当のデータがありません ...</p>
        )}
      </section>
    </PageContainer>
  )
}

export default AdminEntriesPage
