import { getGymEntries } from '@/actions/gyms'
import { getMatchRequests } from '@/actions/match'
import { getProgramEntries } from '@/actions/programs'
import { Heading } from '@/app/(admin)/_components/common'
import { PageContainer, TableContainer } from '@/app/(admin)/_components/container'
import { GymEntryRow, MatchRequestRow, ProgramEntryRow } from '@/app/(admin)/_components/table'

const AdminPage = async () => {
  const gymEntries = await getGymEntries()
  const programEntries = await getProgramEntries()
  const matchRequests = await getMatchRequests()

  console.log('matchRequests', matchRequests)

  return (
    <PageContainer>
      <Heading title="Dashboard" tag="h1" />
      <section className="space-y-4">
        <Heading
          title="ジムのプログラムへのエントリー"
          tag="h2"
          description="新規でジムのプログラムのエントリーが発生してステータスを変更していないデータ"
        />
        {gymEntries && !!gymEntries.length ? (
          <TableContainer>
            {gymEntries
              .filter((entry) => entry.status === 'PENDING')
              .map((entry) => (
                <GymEntryRow key={entry.id} entry={entry} />
              ))}
          </TableContainer>
        ) : (
          <p className="text-sm text-slate-500">... 該当のデータがありません ...</p>
        )}
      </section>

      <section className="space-y-4">
        <Heading
          title="プログラムへのエントリー"
          tag="h2"
          description="プログラムのエントリーが発生してステータスを変更していないデータ"
        />
        {programEntries && !!programEntries.length ? (
          <TableContainer>
            {programEntries
              .filter((entry) => entry.status === 'PENDING')
              .map((entry) => (
                <ProgramEntryRow key={entry.id} entry={entry} />
              ))}
          </TableContainer>
        ) : (
          <p className="text-sm text-slate-500">... 該当のデータがありません ...</p>
        )}
      </section>

      <section className="space-y-4">
        <Heading
          title="ユーザーのマッチングリクエスト"
          tag="h2"
          description="「一緒に運動したい」のリクエストが発生して承認がされていないデータ"
        />
        {matchRequests && !!matchRequests.length ? (
          <TableContainer>
            {matchRequests
              .filter((match) => match.status === 'PENDING')
              .map((match) => (
                <MatchRequestRow key={`${match.senderId}-${match.receiverId}`} match={match} />
              ))}
          </TableContainer>
        ) : (
          <p className="text-sm text-slate-500">... 該当のデータがありません ...</p>
        )}
      </section>

      <section className="space-y-4">
        <Heading title="新規ユーザー" tag="h2" description="1ヶ月以内に新規登録があったユーザー" />
      </section>
    </PageContainer>
  )
}

export default AdminPage
