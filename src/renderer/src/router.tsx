import { createHashRouter } from 'react-router'
import Layout from './components/Layout'
import DashboardPage from './pages/dashboard/DashboardPage'
import EditorPage from './pages/editor/EditorPage'

export const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'editor', element: <EditorPage /> }
    ]
  }
])
