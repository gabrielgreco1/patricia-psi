import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const Hero = () => {
    return (
        <section id="inicio" className="relative min-h-[90vh] flex flex-col justify-center bg-darker-bg pt-24 overflow-hidden">
            {/* Background radial glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-dark-bg/40 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container-custom relative z-10 w-full">
                <div className="max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex items-center gap-2 text-primary-gold mb-6"
                    >
                        <Sparkles size={14} />
                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
                            PSICANÁLISE & BEM-ESTAR
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.05] mb-8 tracking-tighter"
                    >
                        Reconecte-se com <br />
                        <span className="text-primary-gold italic font-normal">seu eu interior</span> <br />
                        e transforme sua vida
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-muted-text/80 mb-10 max-w-2xl leading-relaxed"
                    >
                        Patricia Araújo oferece sessões de psicanálise e terapias integrativas que promovem o equilíbrio emocional e a clareza mental. Atendimento focado na sua singularidade.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 mb-16"
                    >
                        <a href="#contato" className="btn-gold">
                            Agendar Sessão
                        </a>
                        <a href="#terapias" className="btn-outline-white">
                            Conhecer Terapias
                        </a>
                    </motion.div>
                </div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="border-t border-white/10 pt-10 grid grid-cols-2 md:grid-cols-4 gap-8"
                >
                    <div>
                        <span className="block text-2xl md:text-3xl font-serif font-bold text-white mb-1">10+</span>
                        <p className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Anos de Experiência</p>
                    </div>
                    <div>
                        <span className="block text-2xl md:text-3xl font-serif font-bold text-white mb-1">2</span>
                        <p className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Modalidades de Atendimento</p>
                    </div>
                    <div>
                        <span className="block text-2xl md:text-3xl font-serif font-bold text-white mb-1">100%</span>
                        <p className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Comprometimento</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
