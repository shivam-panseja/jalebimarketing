import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './src/components/pages/Home';
import About from './src/components/pages/About';
import Vision from './src/components/pages/Vision';
import Mission from './src/components/pages/Mission';
import CaseStudies from './src/components/pages/CaseStudies';
import CreativeZone from './src/components/pages/CreativeZone';
import Package from './src/components/pages/Package';
import Contact from './src/components/pages/Contact';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/creative-zone" element={<CreativeZone />} />
        <Route path="/packages" element={<Package />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
