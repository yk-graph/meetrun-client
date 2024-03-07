export default function TopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* TOPページの背景動画を固定するレイアウト指定 */}
      <div className="relative h-screen">
        <video
          playsInline
          muted
          autoPlay
          loop
          className="fixed -z-10 bg-fixed bg-center bg-cover bg-no-repeat inset-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.77777778vh] h-[56.25vw] min-h-full min-w-full"
        >
          <source src="/videos/running-city.mp4" />
        </video>
        <div className="absolute top-0 w-full h-screen bg-black/25" />
      </div>

      {/* TOPページに表示されるコンテンツは背景動画の上でパララックスにする */}
      <div className="absolute inset-0">{children}</div>
    </>
  )
}
