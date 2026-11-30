import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useFilters } from '../context/FilterContext'
import { useRole } from '../context/RoleContext'
import { canAccess } from '../nav'
import { CollectionBar } from './CollectionBar'
import { Header } from './Header'
import { LeftTree } from './LeftTree'
import { RightFilters } from './RightFilters'

export function AppLayout() {
  const { role } = useRole()
  const location = useLocation()
  const { leftOpen, rightOpen, setLeftOpen, setRightOpen } = useFilters()

  useEffect(() => {
    const onResize = () => {
      setLeftOpen(window.innerWidth >= 1024)
      setRightOpen(window.innerWidth >= 1280)
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [setLeftOpen, setRightOpen])

  if (!canAccess(role, location.pathname)) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="flex min-h-svh flex-col bg-canvas">
      <Header onToggleLeft={() => setLeftOpen(!leftOpen)} onToggleRight={() => setRightOpen(!rightOpen)} />
      <div className="relative flex min-h-0 flex-1">
        <div className={leftOpen ? 'absolute inset-y-0 left-0 z-30 lg:static' : 'hidden lg:flex'}>
          <LeftTree />
        </div>
        <main className="min-w-0 flex-1 overflow-auto p-4">
          <Outlet />
        </main>
        <div className={rightOpen ? 'absolute inset-y-0 right-0 z-30 xl:static' : 'hidden xl:block'}>
          <RightFilters />
        </div>
      </div>
      <CollectionBar />
    </div>
  )
}
