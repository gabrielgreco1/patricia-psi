import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    const links = [
        { label: 'Início', href: '#inicio' },
        { label: 'Sobre', href: '#sobre' },
        { label: 'Terapias', href: '#terapias' },
        { label: 'Contato', href: '#contato' },
    ];

    return (
        <footer className="bg-darker-bg text-white pt-20 pb-10 relative overflow-hidden border-t border-white/[0.06]">
            {/* Gold blob */}
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-gold/[0.04] rounded-full blur-[100px] pointer-events-none" />

            <div className="container-custom relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-14 mb-16">

                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-serif text-white mb-2 tracking-tight">Patricia Araújo</h2>
                        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-primary-gold/80 mb-1">
                            Psicanalista · Terapeuta Integrativa
                        </p>
                        <p className="text-[9px] text-white/20 uppercase tracking-[0.2em] font-light">
                            CRP 06/123456
                        </p>
                    </motion.div>

                    {/* Nav links */}
                    <nav className="flex flex-wrap gap-x-10 gap-y-4">
                        {links.map((l, i) => (
                            <motion.a
                                key={l.href}
                                href={l.href}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/35 hover:text-primary-gold transition-colors duration-300 relative group"
                            >
                                {l.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary-gold group-hover:w-full transition-all duration-300" />
                            </motion.a>
                        ))}
                    </nav>
                </div>

                {/* Divider + copyright */}
                <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] font-bold uppercase tracking-[0.2em] text-white/15">
                    <p>© {new Date().getFullYear()} Patricia Araújo · Todos os direitos reservados</p>
                    <div className="flex gap-8">
                        <span className="hover:text-white/30 transition-colors cursor-default">Privacidade</span>
                        <span className="hover:text-white/30 transition-colors cursor-default">Termos</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
