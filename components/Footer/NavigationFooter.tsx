export default function NavigationFooter() {
  return (
    <footer className="border-t border-border px-3 py-4">
      <div className="flex items-center gap-3 px-3 py-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
          AD
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            Admin User
          </p>
          <p className="text-xs text-muted truncate">admin@ladyfirst.com</p>
        </div>
      </div>
    </footer>
  );
}
