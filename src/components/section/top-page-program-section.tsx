import { getPrograms } from '@/actions'
import { ProgramSlider } from '@/components/slider'

export const TopPageProgramSection = async () => {
  const fetchPrograms = await getPrograms().then((res) => res.data)

  // プログラムが存在する場合はカテゴリーごとにソートして表示させる
  const programs = fetchPrograms ? fetchPrograms.sort((a, b) => (a.category < b.category ? 1 : -1)) : []

  return (
    <div className="py-8 px-0">
      <ProgramSlider programs={programs} />
    </div>
  )
}
