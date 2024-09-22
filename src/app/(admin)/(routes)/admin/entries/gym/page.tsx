import { Heading, MenuAccordion } from '@/app/(admin)/_components/common'
import { PageContainer } from '@/app/(admin)/_components/container'
import { TableHead } from '@/app/(admin)/_components/table'
import { TABLE_DATA_WIDTH_DETAIL, TABLE_DATA_WIDTH_START_DATE, TABLE_DATA_WIDTH_STATUS } from '@/constants'

const items = [
  { label: 'ステータス', width: TABLE_DATA_WIDTH_STATUS },
  { label: '開催日', width: TABLE_DATA_WIDTH_START_DATE },
  { label: 'ジム名' },
  { label: 'ユーザー' },
  { label: '詳細', width: TABLE_DATA_WIDTH_DETAIL },
]

const AdminEntriesPage = () => {
  return (
    <PageContainer>
      <Heading
        title="ジムのプログラムのエントリー"
        tag="h1"
        description="ジムのプログラムへのエントリーが発生した場合に表示されます"
      />
      <MenuAccordion>
        <div>Search Form</div>
      </MenuAccordion>
      <TableHead headerItems={items} />
    </PageContainer>
  )
}

export default AdminEntriesPage
