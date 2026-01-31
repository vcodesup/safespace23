import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AboutPage from './pages/About';
import FaqPage from './pages/FaqPage';
import Reflections from './pages/Reflections';
import BlogPostPage from './pages/BlogPostPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Add openBooking={() => {}} to each route. 
              The Layout will replace this with the REAL function 
              when the page actually loads.
          */}
          <Route 
            path="/" 
            element={<Home />} 
          />
          <Route 
            path="/about" 
            element={<AboutPage isDarkMode={false}/>} 
          />
          <Route 
            path="/faq" 
            element={<FaqPage isDarkMode={false} />} 
          />
          <Route path="/reflections" element={<Reflections isDarkMode={false} />} />

<Route path="/blog/:id" element={<BlogPostPage isDarkMode={false} />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;