import { AdminPanelContainer } from '@/components/container'
import { AdminPanelRow } from '@/components/row'
import { PROGRAM_CATEGORY } from '@/constants'
import { AdminProgramCategoryPanelType, ProgramIndexResponse } from '@/types'

async function fetchPrograms(): Promise<ProgramIndexResponse[]> {
  const res = await fetch(`${process.env.API_URL}/programs`, {
    cache: 'no-store',
  })

  return await res.json()
}

async function ProgramCategoryPanel() {
  const programs = await fetchPrograms()

  // カテゴリー別でプログラムを集計
  const filteredPrograms = programs.reduce((acc, program) => {
    if (!acc[program.category]) {
      acc[program.category] = {
        category: program.category,
        total: 0,
        programs: [],
      }
    }

    acc[program.category].total += 1
    acc[program.category].programs.push(program)

    return acc
  }, {} as AdminProgramCategoryPanelType)

  // total で降順にソート
  const sortedPrograms = Object.values(filteredPrograms).sort((a, b) => b.total - a.total)

  // プログラムの総数
  const totalPrograms = programs.length || 0

  return (
    <AdminPanelContainer title={`現在の登録プログラム ${totalPrograms}件`}>
      <div className="space-y-2">
        {sortedPrograms.map((program) => (
          <AdminPanelRow
            key={program.category}
            title={PROGRAM_CATEGORY[program.category]}
            result={`${program.total}件`}
            href={`/admin/programs?categories=${program.category}`}
          />
        ))}
      </div>
    </AdminPanelContainer>
  )
}

export default ProgramCategoryPanel
