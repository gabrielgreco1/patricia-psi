import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-darker-bg text-white py-20 border-t border-white/5">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
                    <div>
                        <h2 className="text-2xl font-serif font-bold text-white mb-2 tracking-tight">Patricia Araújo</h2>
                        <p className="text-primary-gold font-bold tracking-[0.3em] uppercase text-[10px]">Psicanalista • Terapeuta Integrativa</p>
                    </div>

                    <nav className="flex flex-wrap gap-x-12 gap-y-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                        <a href="#inicio" className="hover:text-primary-gold transition-colors">Início</a>
                        <a href="#sobre" className="hover:text-primary-gold transition-colors">Sobre</a>
                        <a href="#terapias" className="hover:text-primary-gold transition-colors">Terapias</a>
                        <a href="#contato" className="hover:text-primary-gold transition-colors">Contato</a>
                    </nav>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 mt-12 border-t border-white/5 text-[10px] font-bold uppercase tracking-widest text-white/20">
                    <p>© {new Date().getFullYear()} Patricia Araújo • CRP 06/123456</p>
                    <div className="flex gap-8">
                        <span>Desenvolvido com excelência</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
