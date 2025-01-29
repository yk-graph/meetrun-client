import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center gap-4">
      <h2 className="text-2xl text-slate-500 font-bold">ページが存在しません</h2>
      <Link href="/admin/programs">Programsページに戻る</Link>
    </div>
  )
}
