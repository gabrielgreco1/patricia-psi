import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SoulAnimation from './SoulAnimation';

const Hero = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    };
    const item = {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <section id="inicio" className="relative min-h-screen flex items-start lg:items-center bg-darker-bg overflow-hidden pt-32 md:pt-36">
            {/* Background gradients */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-1/3 left-1/4 w-[700px] h-[700px] bg-primary-gold/[0.04] rounded-full blur-[180px]" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary-dark-teal/20 rounded-full blur-[140px]" />
            </div>

            <div className="container-custom relative z-10 w-full py-8 md:py-14 lg:py-20">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* — Left: Text — */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="flex flex-col"
                    >
                        <motion.h1
                            variants={item}
                            className="text-[clamp(4rem,9vw,9rem)] mb-6 leading-[0.87] tracking-[-0.03em] text-white font-serif"
                        >
                            Onde a<br />
                            alma<br />
                            <em className="not-italic text-primary-gold font-normal">encontra voz.</em>
                        </motion.h1>

                        <motion.p
                            variants={item}
                            className="text-lg md:text-xl text-white/65 max-w-xl mb-10 leading-relaxed font-light"
                        >
                            Psicanalista e terapeuta integrativa, ofereço um espaço seguro de escuta e acolhimento para adolescentes, adultos e casais. Porque o que você sente faz sentido — e você não está sozinha.
                        </motion.p>

                        <motion.div variants={item} className="flex flex-wrap gap-4">
                            <a href="#contato" className="btn-gold group">
                                <span className="flex items-center gap-2">
                                    Agendar Consulta
                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                                </span>
                            </a>
                            <a href="#terapias" className="btn-outline">
                                Conhecer Abordagens
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* — Right: Soul Animation — */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
                        className="relative flex justify-center items-center"
                    >
                        <div className="w-full max-w-[480px] relative">
                            <SoulAnimation />
                            <motion.div
                                animate={{ y: [0, -18, 0], rotate: [0, 5, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-12 -right-12 w-36 h-36 border border-primary-gold/10 rounded-full pointer-events-none"
                            />
                            <motion.div
                                animate={{ y: [0, 14, 0], rotate: [0, -4, 0] }}
                                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                                className="absolute -bottom-16 -left-12 w-52 h-52 border border-white/[0.04] rounded-full pointer-events-none"
                            />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
