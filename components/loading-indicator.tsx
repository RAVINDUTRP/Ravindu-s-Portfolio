export default function LoadingIndicator() {
  return (
    <div role="status" aria-label="Loading portfolio" className="flex items-center justify-center">
      <div aria-hidden="true" className="relative h-12 w-12">
        <span className="absolute inset-0 rounded-full border border-gray-800" />
        <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-gray-400 border-r-gray-600 motion-safe:animate-[spin_0.8s_linear_infinite]" />
        <span className="absolute inset-[18px] rounded-full bg-gray-500/70 shadow-[0_0_14px_rgba(156,163,175,0.3)] motion-safe:animate-pulse" />
      </div>
    </div>
  )
}
