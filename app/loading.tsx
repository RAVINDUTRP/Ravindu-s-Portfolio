import LoadingIndicator from "@/components/loading-indicator"

export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black text-gray-400">
      <LoadingIndicator />
    </main>
  )
}
