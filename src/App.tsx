import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActionButton from './components/FloatingActionButton';
import Home from './pages/Home';
import About from './pages/About';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import SEO from './components/SEO';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <SEO
                    title="All Round Cleaning Services | Professional Cleaning in Boksburg & Gauteng"
                    description="Reliable, professional cleaning services in Boksburg & Gauteng. Carpet, house, office, deep cleaning & move-out services. 4.4★ rating. Call 086 102 7271 today!"
                    keywords="cleaning services Boksburg, carpet cleaning Gauteng, office cleaning, house cleaning, move-out cleaning, deep cleaning, professional cleaners"
                  />
                  <Home />
                </>
              }
            />
            <Route
              path="/about"
              element={
                <>
                  <SEO
                    title="About Us | All Round Cleaning Services Boksburg"
                    description="Learn about All Round Cleaning Services - a professional cleaning company in Boksburg with experienced teams, hands-on management, and a commitment to quality."
                    keywords="cleaning company Boksburg, about us, professional cleaners, cleaning services Gauteng"
                  />
                  <About />
                </>
              }
            />
            <Route
              path="/testimonials"
              element={
                <>
                  <SEO
                    title="Client Reviews | All Round Cleaning Services"
                    description="Read what our satisfied customers say about All Round Cleaning Services. 4.4★ average rating with 7+ reviews from happy clients in Boksburg & Gauteng."
                    keywords="cleaning reviews Boksburg, customer testimonials, cleaning service ratings, client feedback"
                  />
                  <Testimonials />
                </>
              }
            />
            <Route
              path="/contact"
              element={
                <>
                  <SEO
                    title="Contact Us | All Round Cleaning Services | 086 102 7271"
                    description="Get a free quote for cleaning services in Boksburg & Gauteng. Call 086 102 7271 or fill out our contact form. Open Mon-Fri 8am-5pm, Sat 8am-1pm."
                    keywords="contact cleaning services Boksburg, cleaning quote, cleaning services phone number, Boksburg cleaners"
                  />
                  <Contact />
                </>
              }
            />
          </Routes>
        </main>
        <Footer />
        <FloatingActionButton />
      </div>
    </Router>
  );
}

export default App;
