import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from '../ScrollToTop'

const MainLayout = () => {
  return (
    <div>
      <ScrollToTop />
      <Navbar />
      <main className="min-h-screen lg:pb-0'">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
