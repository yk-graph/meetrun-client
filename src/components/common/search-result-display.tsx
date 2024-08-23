interface SearchResultDisplayProps {
  result: string
  searchParamsStrings: string
}

export const SearchResultDisplay = ({ result, searchParamsStrings }: SearchResultDisplayProps) => {
  return (
    <div className="space-y-2 mb-8">
      <div className="flex items-start gap-x-4">
        <p className="w-28 text-slate-500 font-bold">ヒットした件数</p>
        <p className="flex-1 font-bold">{result}</p>
      </div>
      <div className="flex items-start gap-x-4">
        <p className="w-28 text-slate-500 font-bold">絞り込んだ条件</p>
        <p className="flex-1 font-bold break-keep">{searchParamsStrings}</p>
      </div>
    </div>
  )
}
