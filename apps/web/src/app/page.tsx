import { Suspense } from 'react';
import { verifySession } from '@/lib/dal';
import { apiFetch } from '@/lib/api';
import { LogoutButton } from '@/components/logout-button';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
}

async function Dashboard() {
  const session = await verifySession();
  const user = await apiFetch<UserProfile>(`/users/${session.sub}`);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold text-zinc-900">
          Welcome, {user.name}
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          {user.email} · {user.role}
        </p>
        <div className="mt-6">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-zinc-50">
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center text-sm text-zinc-500">
            Loading…
          </div>
        }
      >
        <Dashboard />
      </Suspense>
    </main>
  );
}
