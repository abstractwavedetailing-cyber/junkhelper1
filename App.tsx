import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Estimate from './pages/Estimate';
import Pricing from './pages/Pricing';
import Services from './pages/Services';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  // Hide header/footer on estimate page for focus mode, or keep simplified?
  // Let's keep them but maybe simplify header in future. For now, consistent layout.
  // Actually, standard landing page practice often removes nav distractions on conversion pages.
  // But let's keep it simple for this implementation.

  return (
    <div className="flex flex-col min-h-screen font-sans text-white bg-dark">
      {location.pathname !== '/estimate' && <Header />}
      <main className="flex-grow">
        {children}
      </main>
      {location.pathname !== '/estimate' && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/estimate" element={<Estimate />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;