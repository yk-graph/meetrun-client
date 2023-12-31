export default function TopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-ful relative">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <video
          className="absolute min-h-full min-w-full -z-10"
          playsInline
          autoPlay
          muted
          loop
        >
          <source src="/running.mp4" type="video/mp4" />
        </video>
      </div>
      {children}
    </div>
  )
}
