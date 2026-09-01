interface SubmitButtonProps {
  isLoading: boolean;
  label?: string;
}

export default function SubmitButton({ isLoading, label = "Sign In" }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20"
    >
      {isLoading ? "Signing In..." : label}
    </button>
  );
}
