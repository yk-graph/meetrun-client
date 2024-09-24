import { ResetSearchButton, SubmitSearchButton } from '@/components/admin/button'
import { CityInput, KeywordInput, PrefectureInput } from '@/components/admin/input'

export const GymSearchForm = () => {
  return (
    <div className="flex gap-4">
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
