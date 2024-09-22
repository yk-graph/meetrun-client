import { Heading, MenuAccordion } from '@/app/(admin)/_components/common'
import { TableHead } from '@/app/(admin)/_components/table'

const items = [
  { label: 'ステータス', width: 24 },
  { label: '開催日', width: 32 },
  { label: 'ジム名' },
  { label: 'ユーザー' },
  { label: '詳細', width: 12 },
]

const AdminEntriesPage = () => {
  return (
    <div className="space-y-4">
      <Heading
        title="ジムのプログラムのエントリー"
        tag="h1"
        description="ジムのプログラムへのエントリーが発生した場合に表示されます"
      />
      <MenuAccordion>
        <div>Search Form</div>
      </MenuAccordion>
      <TableHead headerItems={items} />
    </div>
  )
}

export default AdminEntriesPage
