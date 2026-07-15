import './dashboardSidebar.scss'

const DashboardSidebar = () =>
{
  return (
    <>
      <aside className="admin-sidebar__container">
        <nav className="admin-sidebar">
          <div className="admin-sidebar__links">
            <div className="admin-sidebar__link">
              <h3>Home</h3>
            </div>
          </div>
          <div className="admin-sidebar__links">
            <div className="admin-sidebar__link">
              <h3>Users</h3>
            </div>
          </div>
          <div className="admin-sidebar__links">
            <div className="admin-sidebar__link">
              <h3>Products</h3>
            </div>
          </div>
        </nav>
      </aside>
    </>
  )
}

export default DashboardSidebar
