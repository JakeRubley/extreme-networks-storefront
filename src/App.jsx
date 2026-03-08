import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage';
import SwitchesPage from './pages/SwitchesPage';
import AccessPointsPage from './pages/AccessPointsPage';
import IndustrialPage from './pages/IndustrialPage';
import CloudPage from './pages/CloudPage';
import BusinessPage from './pages/BusinessPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/switches" element={<SwitchesPage />} />
            <Route path="/access-points" element={<AccessPointsPage />} />
            <Route path="/industrial" element={<IndustrialPage />} />
            <Route path="/cloud" element={<CloudPage />} />
            <Route path="/business" element={<BusinessPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
