import { getGreeting } from '../utils/constants';
import DashboardCards from '../components/dashboard/DashboardCards';
import EmployeeDirectory from '../components/employee/EmployeeDirectory';
import { useEmployees } from '../hooks/useEmployees';

function Dashboard() {
  const { stats } = useEmployees();

  return (
    <>
      <div className="animate-fade-in-up">
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '26px',
            fontWeight: 600,
            color: '#000000',
            letterSpacing: '-0.3px',
            margin: '0 0 4px',
          }}
        >
          Good {getGreeting()}, Sri Harshita 👋
        </h1>
        <p style={{ fontSize: '14px', color: '#767a6c', margin: 0 }}>
          Here&apos;s what&apos;s happening with your team today.
        </p>
      </div>

      <DashboardCards stats={stats} />

      <EmployeeDirectory />
    </>
  );
}

export default Dashboard;
