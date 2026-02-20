import React from 'react';
import { motion } from 'framer-motion';
import patriciaImg from '../assets/patricia.jpeg';

const About = () => {
    return (
        <section id="sobre" className="section-spacing bg-white text-darker-bg">
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] bg-dark-bg/5 overflow-hidden shadow-2xl">
                            <img
                                src={patriciaImg}
                                alt="Patricia Araújo"
                                className="w-full h-full object-cover"
                            />
                            {/* Elegant deco border */}
                            <div className="absolute top-4 right-4 bottom-4 left-4 border border-white/20 pointer-events-none"></div>
                        </div>
                        {/* Subtle floating accent */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-gold/10 -z-10"></div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0a4d4d] mb-4 block">Sobre Mim</span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-[1.1] tracking-tighter">Ética e Humanidade no <br /><span className="italic font-normal">Processo Analítico</span></h2>

                        <div className="space-y-5 text-base md:text-lg text-slate-600 leading-relaxed">
                            <p>
                                Como Psicanalista e Terapeuta Integrativa, minha prática é dedicada a oferecer um espaço de acolhimento e escuta analítica que respeita a complexidade de cada indivíduo.
                            </p>
                            <p>
                                Busco integrar o rigor técnico da psicanálise com abordagens holísticas que visam o equilíbrio pleno do ser. Minha missão é auxiliar você no seu processo de autoconhecimento e transformação.
                            </p>
                        </div>

                        <div className="mt-10 pt-10 border-t border-slate-100 grid sm:grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-bold text-darker-bg mb-1 uppercase text-[10px] tracking-widest">Acolhimento</h4>
                                <p className="text-sm text-slate-500 font-light leading-relaxed">Escuta ativa e empática, focada em criar um vínculo de confiança.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-darker-bg mb-1 uppercase text-[10px] tracking-widest">Compromisso</h4>
                                <p className="text-sm text-slate-500 font-light leading-relaxed">Ética inegociável e sigilo profissional em todos os momentos.</p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
