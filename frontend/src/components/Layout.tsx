import Topbar from './Topbar'
import Header from './Header'
import Footer from './Footer'
import { useLocation } from 'react-router-dom'

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const isHome = location.pathname === '/'
  return (
    <div className="min-h-screen">
      {!isHome && <Topbar />}
      <Header />
      <main className={`${isHome ? '' : 'py-8'}`}>{children}</main>
      <Footer />
    </div>
  )
}


