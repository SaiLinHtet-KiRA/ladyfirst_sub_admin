export default function ProductLoading() {
  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto animate-pulse">
      <div className="flex items-center gap-3">
        <div className="h-6 w-48 rounded bg-muted" />
        <div className="h-5 w-16 rounded-full bg-muted" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="aspect-square rounded-lg bg-muted" />
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-16 h-16 rounded-lg bg-muted" />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="h-8 w-32 rounded bg-muted" />

          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex justify-between">
                <div className="h-4 w-20 rounded bg-muted" />
                <div className="h-4 w-24 rounded bg-muted" />
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-border">
            <div className="h-4 w-16 rounded bg-muted mb-2" />
            <div className="h-4 w-32 rounded bg-muted" />
          </div>

          <div className="pt-3 border-t border-border">
            <div className="h-4 w-20 rounded bg-muted mb-2" />
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-3/4 rounded bg-muted mt-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
