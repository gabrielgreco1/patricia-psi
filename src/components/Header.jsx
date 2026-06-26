import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Terapias', href: '#terapias' },
    { name: 'Contato', href: '#contato' },
];

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-8'}`}>
            <div className={`container-custom transition-all duration-500 ${scrolled ? 'max-w-[1200px]' : ''}`}>
                <div className={`flex justify-between items-center px-6 md:px-8 py-4 rounded-full transition-all duration-500 ${scrolled ? 'glass-card' : ''}`}>

                    {/* Brand */}
                    <a href="#inicio" className="group flex flex-col leading-none">
                        <span className="text-3xl md:text-4xl font-serif font-bold text-white group-hover:text-primary-gold transition-colors duration-300 tracking-tight">
                            Patricia Araújo
                        </span>
                        <span className="text-[9px] md:text-[12px] uppercase tracking-[0.22em] md:tracking-[0.42em] text-primary-gold/75 font-bold mt-3">
                            Psicanálise · Terapias Integrativas
                        </span>
                    </a>

                    {/* Desktop nav */}
                    <nav className="hidden lg:flex items-center gap-10">
                        {navLinks.map((l) => (
                            <a
                                key={l.name}
                                href={l.href}
                                className="relative text-[12px] font-bold uppercase tracking-[0.22em] text-white/60 hover:text-primary-gold transition-colors duration-300 group"
                            >
                                {l.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary-gold group-hover:w-full transition-all duration-300" />
                            </a>
                        ))}
                        <a href="#contato" className="btn-gold !px-7 !py-3 !text-[10px] rounded-full">
                            Agendar
                        </a>
                    </nav>

                    {/* Mobile toggle */}
                    <button
                        className="lg:hidden text-white p-2 hover:text-primary-gold transition-colors"
                        onClick={() => setOpen(!open)}
                        aria-label="Menu"
                    >
                        {open ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-darker-bg/97 backdrop-blur-2xl z-[60] flex flex-col items-center justify-center gap-10 lg:hidden"
                    >
                        <button
                            className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors"
                            onClick={() => setOpen(false)}
                        >
                            <X size={28} />
                        </button>

                        {navLinks.map((l, i) => (
                            <motion.a
                                key={l.name}
                                href={l.href}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                                className="text-4xl font-serif text-white hover:text-primary-gold transition-colors"
                                onClick={() => setOpen(false)}
                            >
                                {l.name}
                            </motion.a>
                        ))}

                        <motion.a
                            href="#contato"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.35 }}
                            className="btn-gold rounded-full mt-4"
                            onClick={() => setOpen(false)}
                        >
                            Agendar Sessão
                        </motion.a>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
