export default function SkeletonCard() {
  return (
    <div className="rounded-3xl bg-white border border-gray-100 p-5 space-y-3 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="h-5 w-28 bg-gray-100 rounded-full animate-pulse" />
        <div className="h-6 w-16 bg-gray-100 rounded-full animate-pulse" />
      </div>
      <div className="h-10 w-20 bg-gray-100 rounded-xl animate-pulse" />
      <div className="h-3 w-full bg-gray-100 rounded-full animate-pulse" />
      <div className="h-10 w-full bg-gray-100 rounded-2xl animate-pulse" />
    </div>
  )
}
