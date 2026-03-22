import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import FinancialOptions from './components/FinancialOptions';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <AboutUs />
        <Services />
        <FinancialOptions />
        <SocialProof />
      </main>
      <Footer />
    </div>
  );
}

export default App;
