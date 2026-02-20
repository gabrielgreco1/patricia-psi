import React from 'react';
import { MessageSquare } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Specialties from './components/Specialties';
import Contact from './components/Contact';
import Footer from './components/Footer';

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/5511983308388?text=Olá Patricia, gostaria de agendar uma consulta."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center animate-bounce"
      aria-label="Contato via WhatsApp"
    >
      <MessageSquare size={32} />
    </a>
  );
};

function App() {
  return (
    <div className="App selection:bg-teal/30 selection:text-dark-purple">
      <Header />
      <main>
        <Hero />
        <About />
        <Specialties />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
