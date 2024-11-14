import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="h-full w-full flex flex-col justify-center items-center gap-4">
      <h2 className="text-2xl text-slate-500 font-bold">ページが存在しません</h2>
      <Link href="/admin/programs">プログラム一覧ページに戻る</Link>
    </div>
  )
}
