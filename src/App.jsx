import React from 'react';
import { MessageSquare } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Specialties from './components/Specialties';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-primary-gold z-[100] origin-left"
      style={{ scaleX }}
    />
  );
};

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/5511983308388?text=Olá Patricia, gostaria de agendar uma consulta."
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-premium flex items-center justify-center"
      aria-label="Contato via WhatsApp"
    >
      <MessageSquare size={24} />
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
      </span>
    </motion.a>
  );
};

function App() {
  return (
    <div className="App selection:bg-primary-gold/30 selection:text-white">
      <ScrollProgress />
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
