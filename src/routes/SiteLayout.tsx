import { Outlet, useLocation } from 'react-router'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Nav from '../components/Header/Nav'
import ServerErrorBoundary from '../components/ServerErrorBoundary'

export default function SiteLayout() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <Nav />
      <main id="main-content" className="flex-1">
        <ServerErrorBoundary key={pathname}>
          <Outlet />
        </ServerErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}
