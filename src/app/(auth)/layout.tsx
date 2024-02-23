import { Footer } from '@/components/footer'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <div className="flex-1 flex justify-center items-center px-4 md:px-16">
        <div className="w-full max-w-md">{children}</div>
      </div>
      <Footer />
    </div>
  )
}
