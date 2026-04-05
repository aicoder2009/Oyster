import { Outlet, NavLink } from 'react-router'

function Layout(): React.JSX.Element {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-oyster-bg">
      <aside className="flex w-56 flex-col border-r border-oyster-border bg-oyster-surface">
        <div className="px-5 py-6">
          <h1 className="text-xl font-bold tracking-tight text-oyster-purple-400">
            Oyster
          </h1>
        </div>

        <nav className="flex flex-col gap-1 px-3">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-oyster-purple-500/20 text-oyster-purple-400'
                  : 'text-gray-400 hover:bg-oyster-surface-alt hover:text-gray-200'
              }`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/editor"
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-oyster-teal-500/20 text-oyster-teal-400'
                  : 'text-gray-400 hover:bg-oyster-surface-alt hover:text-gray-200'
              }`
            }
          >
            Editor
          </NavLink>
        </nav>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
