import ActivityFeed from '../components/dashboard/ActivityFeed.jsx';
import DashboardHeader from '../components/dashboard/DashboardHeader.jsx';
import RecentResumes from '../components/dashboard/RecentResumes.jsx';
import ResumeHealth from '../components/dashboard/ResumeHealth.jsx';
import StatsCards from '../components/dashboard/StatsCards.jsx';
import UpgradeBanner from '../components/dashboard/UpgradeBanner.jsx';

export default function Dashboard() {
  return (
    <div className="bg-slate-50 transition-colors dark:bg-slate-950">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <DashboardHeader />

        <div className="mt-8">
          <StatsCards />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <RecentResumes />

          <div className="space-y-8">
            <UpgradeBanner />
            <ResumeHealth />
            <ActivityFeed />
          </div>
        </div>
      </section>
    </div>
  );
}
