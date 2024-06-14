import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col gap-4 justify-center items-center absolute top-0 left-0 min-h-screen w-full bg-gradient-to-tl from-cyan-100 to-emerald-900">
      <h2 className="text-lg text-white font-bold">ページが見つかりませんでした</h2>
      <Link href="/" className="text-white underline">
        トップページへ
      </Link>
    </div>
  )
}
