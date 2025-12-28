
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import AviService from './pages/AviService';
import Testimonials from './pages/Testimonials';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Pricing from './pages/Pricing';
import Login from './pages/Login';
import Register from './pages/Register';
import StudyAbroad from './pages/StudyAbroad';
import Procedures from './pages/Procedures';
import FAQ from './pages/FAQ';
import NotFound from './pages/NotFound';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/avi" element={<AviService />} />
          <Route path="/etudes-etranger" element={<StudyAbroad />} />
          <Route path="/procedures" element={<Procedures />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/temoignages" element={<Testimonials />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/tarifs" element={<Pricing />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/contact" element={<Home />} />
          <Route path="*" element={<NotFound message="Page non trouvée" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
