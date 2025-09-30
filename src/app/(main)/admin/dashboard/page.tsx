import MainLayout from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdminDashboardPage() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>System Management</CardTitle>
            <CardDescription>
              Admin features for database management, manual data entry, and system oversight will be available here.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </MainLayout>
  );
}
