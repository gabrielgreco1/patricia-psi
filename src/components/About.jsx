import React from 'react';
import { motion } from 'framer-motion';
import patriciaImg from '../assets/foto.jpeg';

const item = (delay = 0) => ({
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay }
});

const About = () => {
    return (
        <section id="sobre" className="section-spacing bg-light-bg relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.025] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
            <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary-gold/10 rounded-full blur-[140px] pointer-events-none" />

            <div className="container-custom relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">

                    {/* — Photo — */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="relative"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.7 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, duration: 0.7, ease: "backOut" }}
                            className="absolute -top-6 -left-6 z-10 w-20 h-20 bg-primary-gold flex items-center justify-center shadow-lg"
                        >
                            <span className="font-serif italic text-3xl text-darker-bg leading-none">P.</span>
                        </motion.div>

                        <div className="relative overflow-hidden shadow-premium group">
                            <img
                                src={patriciaImg}
                                alt="Patricia Araújo — Psicanalista e Terapeuta Integrativa"
                                className="w-full aspect-[3/4] object-cover object-center transition-transform duration-[1.2s] group-hover:scale-[1.04]"
                            />
                            <div className="absolute inset-0 border-[16px] border-white/[0.06] pointer-events-none" />
                        </div>

                        <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary-gold/15 -z-10 rounded-full blur-3xl" />
                    </motion.div>

                    {/* — Text — */}
                    <div className="flex flex-col gap-6">
                        <motion.span {...item(0.1)} className="label-gold">Quem Sou Eu</motion.span>

                        <motion.h2
                            {...item(0.2)}
                            className="text-[clamp(2.5rem,5vw,5rem)] leading-[0.92] tracking-[-0.03em] text-primary-dark-teal"
                        >
                            Escuta que<br />
                            <em className="not-italic text-primary-gold font-normal">Acolhe e Transforma</em>
                        </motion.h2>

                        <motion.div {...item(0.3)} className="space-y-6 text-base md:text-lg text-slate-600 leading-relaxed font-light">
                            <p>
                                Sou psicanalista e terapeuta integrativa, e trabalho com adolescentes, adultos, casais e crianças. Ofereço um espaço seguro para acolher suas dores, dúvidas e inquietações — sem julgamento, com empatia profunda e presença genuína.
                            </p>
                            <blockquote className="border-l-2 border-primary-gold/40 pl-6 italic text-slate-500">
                                "Minha escuta não é apenas técnica — é afeto organizado. É presença que diz: 'Fica, eu estou aqui.' Quem me escuta sente: 'Ufa… agora eu posso respirar.'"
                            </blockquote>
                            <p>
                                Minha jornada começa na sala de aula, como professora, onde descobri que escutar me organizava. Hoje, integro a psicanálise com terapias complementares — Reiki, auriculoterapia e aromaterapia — porque compreendo o ser humano como corpo, mente, emoção, energia e espírito.
                            </p>
                        </motion.div>

                        <motion.div {...item(0.4)} className="mt-6 grid sm:grid-cols-2 gap-8">
                            {[
                                { title: 'Empatia e Acolhimento', desc: 'Um espaço onde o sofrimento é autorizado a existir antes de ser transformado — sem julgamento.' },
                                { title: 'Cuidado Integral', desc: 'Psicanálise aliada a terapias integrativas para tocar onde a palavra não alcança sozinha.' },
                            ].map((f) => (
                                <div key={f.title} className="group">
                                    <h4 className="font-bold text-primary-dark-teal mb-2 uppercase text-[10px] tracking-[0.25em] group-hover:text-primary-gold transition-colors duration-300">
                                        {f.title}
                                    </h4>
                                    <p className="text-sm text-slate-500 font-light leading-relaxed">{f.desc}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
