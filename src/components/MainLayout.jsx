import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

export default function MainLayout() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0a0a0a] text-white font-tajawal">
      <Navbar />
      <ScrollToTop />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
