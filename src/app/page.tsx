import { HealthStatus } from "@/features/health/components/health-status";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-6">
      <h1 className="text-2xl font-semibold">SalesTrail</h1>
      <HealthStatus />
    </main>
  );
}
