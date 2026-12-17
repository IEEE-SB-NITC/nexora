import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import LecturesPage from './pages/LecturesPage';
import WorkshopsPage from './pages/WorkshopsPage';
import HackathonPage from './pages/HackathonPage';
import SchedulePage from './pages/SchedulePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#070B12] text-[#E6F1FF]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/lectures" element={<LecturesPage />} />
            <Route path="/workshops" element={<WorkshopsPage />} />
            <Route path="/hackathon" element={<HackathonPage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
