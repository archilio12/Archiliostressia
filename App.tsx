
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Methods from './pages/Methods';
import Assessment from './pages/Assessment';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Signup from './pages/Signup';
import StressTest from './pages/StressTest';
import Result from './pages/Result';
import Support from './pages/Support';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [userEmail, setUserEmail] = useState<string | null>(localStorage.getItem('archilio_email'));
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!localStorage.getItem('archilio_email'));

  const handleLogin = (email: string) => {
    localStorage.setItem('archilio_email', email);
    setUserEmail(email);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('archilio_email');
    setUserEmail(null);
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onEmailSubmit={handleLogin} isAuthenticated={isAuthenticated} />} />
            <Route path="/signup" element={<Signup onSignup={handleLogin} initialEmail={userEmail || ''} />} />
            <Route path="/test" element={isAuthenticated ? <StressTest /> : <Navigate to="/" />} />
            <Route path="/result" element={<Result />} />
            <Route path="/a-propos" element={<About />} />
            <Route path="/methodes" element={<Methods />} />
            <Route path="/programme" element={<Assessment />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/soutenir" element={<Support />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
