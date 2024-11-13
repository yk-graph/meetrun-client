import { Header } from '@/components/template'

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full flex flex-col">
      <Header />
      <div className="flex-1">{children}</div>
      <footer className="l-container h-20">Footer</footer>
    </div>
  )
}
