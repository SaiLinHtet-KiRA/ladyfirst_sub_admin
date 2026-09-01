import { NavigationTabs } from "@/components/Navigation";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex gap-2 h-full">
      <NavigationTabs />
      {children}
    </main>
  );
}
