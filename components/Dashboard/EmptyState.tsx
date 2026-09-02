export default function EmptyState({ message = "No data found" }: { message?: string }) {
  return (
    <div className="flex items-center justify-center py-20 text-muted text-sm">
      {message}
    </div>
  );
}
