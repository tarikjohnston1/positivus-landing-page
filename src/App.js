import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';

function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const openQuoteModal = () => setIsQuoteModalOpen(true);
  const closeQuoteModal = () => setIsQuoteModalOpen(false);

  return (
    <Router>
      <div className="App">
        <Navbar onQuoteClick={openQuoteModal} />
        <Routes>
          <Route path="/" element={<Home onQuoteClick={openQuoteModal} />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
        <Footer />
        <QuoteModal isOpen={isQuoteModalOpen} onClose={closeQuoteModal} />
      </div>
    </Router>
  );
}

export default App;

