import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { FilterProvider } from './context/FilterContext'
import { RoleProvider } from './context/RoleContext'
import { ToastProvider } from './context/ToastContext'
import { Alerts } from './pages/Alerts'
import { Dashboard } from './pages/Dashboard'
import { Journal } from './pages/Journal'
import { Legal } from './pages/Legal'
import { Lifecycle } from './pages/Lifecycle'
import { Quality } from './pages/Quality'
import { Reports } from './pages/Reports'
import { Rules } from './pages/Rules'
import { Settings } from './pages/Settings'
import { Stands } from './pages/Stands'

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <RoleProvider>
          <FilterProvider>
            <Routes>
              <Route element={<AppLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="journal" element={<Journal />} />
                <Route path="alerts" element={<Alerts />} />
                <Route path="stands" element={<Stands />} />
                <Route path="lifecycle" element={<Lifecycle />} />
                <Route path="legal" element={<Legal />} />
                <Route path="quality" element={<Quality />} />
                <Route path="rules" element={<Rules />} />
                <Route path="reports" element={<Reports />} />
                <Route path="settings" element={<Settings />} />
              </Route>
            </Routes>
          </FilterProvider>
        </RoleProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}
