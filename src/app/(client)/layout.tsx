export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <header className="l-container h-14 w-full flex fixed items-center">Header</header>
      <div className="flex-1">{children}</div>
      <footer className="l-container h-20">Footer</footer>
    </div>
  )
}
