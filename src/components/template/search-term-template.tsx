export const SearchTermTemplate = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center">
        <div className="h-[1px] w-10 bg-stone-200" />
        <p className="text-sm text-stone-500 px-2">絞り込み条件</p>
        <div className="h-[1px] w-10 bg-stone-200" />
      </div>
      <div className="flex items-center gap-2 flex-wrap">{children}</div>
    </div>
  )
}
