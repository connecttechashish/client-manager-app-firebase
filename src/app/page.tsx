'use client';

import { AuthGuard } from '@/components/auth/auth-guard';
import { AppLayout } from '@/components/layout/app-layout';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Smile } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <AuthGuard>
      <AppLayout>
        <div className="flex-1 space-y-4 p-4 sm:p-8">
          <div className="flex items-center justify-between space-y-2">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              Dashboard
            </h1>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Welcome</CardTitle>
                <Smile className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  Hi, {user?.displayName || user?.email?.split('@')[0] || 'User'}!
                </div>
                <p className="text-xs text-muted-foreground pt-1">
                  Here is your client management hub.
                </p>
              </CardContent>
            </Card>
          </div>
          <p className="text-muted-foreground">
            Use the navigation on the left to manage your clients.
          </p>
        </div>
      </AppLayout>
    </AuthGuard>
  );
}
