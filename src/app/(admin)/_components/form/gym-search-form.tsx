import { ResetSearchButton, SubmitSearchButton } from '@/app/(admin)/_components/button'
import { CityInput, KeywordInput, PrefectureInput } from '@/app/(admin)/_components/input'

export const GymSearchForm = () => {
  return (
    <div className="flex gap-4 mt-4">
      <div className="flex-1">
        <PrefectureInput searchType="gym" />
      </div>
      <div className="flex-1">
        <CityInput searchType="gym" />
      </div>
      <div className="flex-1">
        <KeywordInput searchType="gym" />
      </div>
      <div className="w-fit">
        <SubmitSearchButton searchType="gym" />
      </div>
      <div className="w-fit">
        <ResetSearchButton searchType="gym" />
      </div>
    </div>
  )
}
