import { DashboardHeader, DashboardSidebar } from "../../components/importComponents";
import './dashboard.scss';

const Dashboard = () => 
{
  return (
    <>
      <DashboardHeader />
      <div className="dashboard-container">
        <DashboardSidebar />
      </div>
    </>
  )
}

export default Dashboard
