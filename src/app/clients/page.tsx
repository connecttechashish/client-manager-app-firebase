'use client';

import { AuthGuard } from '@/components/auth/auth-guard';
import ClientList from '@/components/clients/client-list';
import { AppLayout } from '@/components/layout/app-layout';

export default function ClientsPage() {
  return (
    <AuthGuard>
      <AppLayout>
        <div className="flex-1 space-y-4 p-4 sm:p-8">
          <div className="flex items-center justify-between space-y-2">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              Clients
            </h1>
          </div>
          <ClientList />
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
