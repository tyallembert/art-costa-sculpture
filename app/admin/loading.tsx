export default function Loading() {
  return (
    <div className="flex items-center justify-center gap-1 p-8 text-muted-foreground">
      <span>Loading</span>
      <span className="inline-flex gap-0.5" aria-hidden="true">
        <span className="animate-[dot_1.4s_ease-in-out_infinite]">.</span>
        <span className="animate-[dot_1.4s_ease-in-out_0.2s_infinite]">.</span>
        <span className="animate-[dot_1.4s_ease-in-out_0.4s_infinite]">.</span>
      </span>
      <style>{`
        @keyframes dot {
          0%, 80%, 100% { opacity: 0.2; }
          40% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
