'use client';

import { useUser } from '@/firebase';

export default function UserDashboardPage() {
  const { user } = useUser();

  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
      <div className="flex flex-col items-center gap-1 text-center">
        <h3 className="text-2xl font-bold tracking-tight">
          Welcome, User!
        </h3>
        <p className="text-sm text-muted-foreground">
          You are logged in as {user?.email}. This is your personal dashboard.
        </p>
      </div>
    </div>
  );
}
