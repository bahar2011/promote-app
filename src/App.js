import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Services from './components/Services';
import PromoteForm from './components/PromoteForm';
import BewerbenForm from './components/BewerbenForm';
import Home from './components/Home';
import Contact from './components/Contact';
import About from './components/About';
const BewerbenPage = () => <BewerbenForm />;

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />}/>
        <Route path="/services/promote" element={<PromoteForm />}/>
        <Route path="/services/bewerben" element={<BewerbenPage />}/>
        {/* Weitere Routen können hier ergänzt werden */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
