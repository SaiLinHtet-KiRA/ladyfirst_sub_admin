export default function ProductsLoading() {
  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <div className="h-6 w-24 rounded bg-muted animate-pulse" />
        <div className="h-4 w-16 rounded bg-muted animate-pulse" />
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-10 rounded-lg bg-muted animate-pulse" />
        <div className="h-10 w-40 rounded-lg bg-muted animate-pulse" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-4 space-y-3 animate-pulse">
            <div className="aspect-square rounded-lg bg-muted" />
            <div className="space-y-1.5">
              <div className="h-4 w-3/4 rounded bg-muted" />
              <div className="h-3 w-1/2 rounded bg-muted" />
            </div>
            <div className="h-4 w-20 rounded bg-muted" />
            <div className="flex justify-between pt-1 border-t border-border">
              <div className="h-3 w-16 rounded bg-muted" />
              <div className="h-3 w-12 rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
