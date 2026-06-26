import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, Sparkles, MessageCircle, Flower2, Ear } from 'lucide-react';

const therapies = [
    {
        id: 'I',
        icon: Brain,
        title: 'Psicanálise',
        description: 'Investigação do inconsciente para compreender padrões emocionais, vínculos primários e abrir novos caminhos. Para ansiedade, crises de pânico, luto e transtorno borderline.',
    },
    {
        id: 'II',
        icon: Sparkles,
        title: 'Reiki',
        description: 'Técnica energética para harmonizar corpo, mente e emoções, restaurando o equilíbrio vital e promovendo bem-estar profundo.',
    },
    {
        id: 'III',
        icon: Ear,
        title: 'Auriculoterapia',
        description: 'Método baseado em acupuntura auricular para alívio de dores, ansiedade e outros desequilíbrios físicos e emocionais.',
    },
    {
        id: 'IV',
        icon: Flower2,
        title: 'Aromaterapia',
        description: 'Sistema dos 13 Aromas: através da preferência olfativa, confecciono um perfume pessoal com óleos essenciais, de acordo com a sua necessidade.',
    },
];

const Specialties = () => {
    return (
        <section id="terapias" className="section-spacing bg-darker-bg relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary-gold/[0.04] rounded-full blur-[160px] -mr-80 -mt-80" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-dark-teal/20 rounded-full blur-[120px] -ml-40 -mb-40" />
            </div>

            <div className="container-custom relative z-10">
                <div className="max-w-3xl mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="label-gold"
                    >
                        Abordagens Terapêuticas
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-[-0.03em] text-white mb-6"
                    >
                        Caminhos para a<br />
                        <em className="not-italic text-primary-gold font-normal">Sua Singularidade</em>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-base md:text-lg text-white/60 leading-relaxed font-light max-w-2xl"
                    >
                        A escuta empática e amorosa, aliada a diferentes abordagens terapêuticas, permite que cada pessoa se reconheça, se fortaleça e transforme suas vivências.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
                    {therapies.map((t, i) => {
                        const Icon = t.icon;
                        return (
                            <motion.article
                                key={t.id}
                                initial={{ opacity: 0, y: 36 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                whileHover={{ y: -6 }}
                                className="glass-card p-10 group relative overflow-hidden cursor-default flex flex-col transition-all duration-500"
                            >
                                <span className="absolute top-6 right-8 text-5xl font-serif font-black text-white/[0.025] group-hover:text-primary-gold/[0.06] transition-colors duration-700 select-none">
                                    {t.id}
                                </span>

                                <div className="mb-8 w-14 h-14 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center group-hover:bg-primary-gold/15 group-hover:border-primary-gold/25 transition-all duration-500">
                                    <Icon className="text-primary-gold" size={28} strokeWidth={1.5} />
                                </div>

                                <h3 className="text-xl font-serif text-white mb-4 group-hover:text-primary-gold transition-colors duration-400">
                                    {t.title}
                                </h3>

                                <p className="text-white/65 text-sm leading-relaxed font-light flex-1 mb-8">
                                    {t.description}
                                </p>

                                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.25em] text-primary-gold/50 group-hover:text-primary-gold transition-colors duration-400">
                                    <a href="#contato">Saber Mais</a>
                                    <span className="h-px bg-primary-gold/30 group-hover:bg-primary-gold transition-all duration-400 w-8 group-hover:w-14" />
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Specialties;
