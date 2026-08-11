import { MetricsGrid } from './MetricsGrid';
import { QuickActions } from './QuickActions';
import { RecentActivity } from './RecentActivity';

export function DashboardView() {
  return (
    <>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-semibold">Dashboard</h1>
          <p className="text-xs text-muted">
            Overview of your data for this period.
          </p>
        </div>
        <button
          type="button"
          className="px-3 py-1.5 rounded bg-primary text-primary-fg text-xs font-medium cursor-pointer hover:opacity-90 transition-opacity"
        >
          + Add new
        </button>
      </div>

      {/* Metrics Grid */}
      <MetricsGrid />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Data Table Container (lg:col-span-2) - populated by Ticket #134 */}
        <div className="lg:col-span-2" data-testid="dashboard-table-container">
          {/* Table placeholder slot */}
        </div>

        {/* Right side panels */}
        <div className="space-y-4">
          <QuickActions />
          <RecentActivity />
        </div>
      </div>
    </>
  );
}
