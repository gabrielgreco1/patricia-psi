import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Início', href: '#inicio' },
        { name: 'Sobre', href: '#sobre' },
        { name: 'Terapias', href: '#terapias' },
        { name: 'Contato', href: '#contato' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-darker-bg/95 backdrop-blur-sm py-4 shadow-lg' : 'bg-transparent py-6'
                }`}
        >
            <div className="container-custom flex justify-between items-center">
                <a href="#inicio" className="group">
                    <span className="block text-xl font-serif font-bold tracking-tight text-white group-hover:text-primary-gold transition-colors">
                        Patricia Araújo
                    </span>
                    <span className="block text-[10px] uppercase tracking-[0.3em] text-primary-gold/80 font-bold -mt-1">
                        Psicanalista • Terapeuta Integrativa
                    </span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a href="#contato" className="ml-4 bg-[#0a4d4d] hover:bg-[#0c5c5c] text-white px-6 py-2.5 rounded-sm flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all">
                        <Phone size={14} />
                        Agendar
                    </a>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`fixed inset-0 bg-darker-bg z-[60] flex flex-col items-center justify-center gap-8 transition-all duration-500 lg:hidden ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
                }`}>
                <button
                    className="absolute top-6 right-6 text-white"
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <X size={32} />
                </button>
                {navLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        className="text-2xl font-serif font-bold text-white hover:text-primary-gold"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        {link.name}
                    </a>
                ))}
                <a href="#contato" className="mt-4 btn-gold" onClick={() => setIsMobileMenuOpen(false)}>
                    Agendar Sessão
                </a>
            </div>
        </header>
    );
};

export default Header;
