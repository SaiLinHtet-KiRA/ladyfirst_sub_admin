interface FormErrorProps {
  error: unknown;
}

export default function FormError({ error }: FormErrorProps) {
  if (!error) return null;

  return (
    <div className="rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
      {"data" in (error as object) ? String((error as { data: unknown }).data) || "Login failed" : "Login failed"}
    </div>
  );
}
