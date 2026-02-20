import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Brain, Sparkles, MessageCircle } from 'lucide-react';

const Specialties = () => {
    const therapies = [
        {
            title: 'Psicanálise Clínica',
            description: 'Mergulho profundo no inconsciente para ressignificar traumas, padrões e desejos, promovendo autonomia.',
            icon: <Brain className="text-primary-gold" size={28} />,
            id: "01"
        },
        {
            title: 'Terapia Integrativa',
            description: 'Cuidado holístico que une técnicas variadas para o equilíbrio total entre mente, corpo e emoções.',
            icon: <Heart className="text-primary-gold" size={28} />,
            id: "02"
        },
        {
            title: 'Orientação de Carreira',
            description: 'Foco no bem-estar profissional, prevenção de burnout e alinhamento de propósito na jornada do trabalho.',
            icon: <Sparkles className="text-primary-gold" size={28} />,
            id: "03"
        },
        {
            title: 'Aconselhamento',
            description: 'Suporte pontual para transições de vida, luto e momentos de crise que exigem escuta qualificada.',
            icon: <MessageCircle className="text-primary-gold" size={28} />,
            id: "04"
        }
    ];

    return (
        <section id="terapias" className="section-spacing bg-darker-bg relative overflow-hidden text-white">
            {/* Decorative radial light */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-dark-bg/30 rounded-full blur-[120px] pointer-events-none -mr-40 -mt-40"></div>

            <div className="container-custom relative z-10">
                <div className="max-w-3xl mb-20">
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary-gold mb-4 block">Especialidades</span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight tracking-tighter italic font-normal">Terapias Específicas <br />para o seu momento</h2>
                    <p className="text-lg md:text-xl text-muted-text/70 leading-relaxed font-light">
                        Cada percurso terapêutico é construído de forma única, respeitando a sua história e as suas necessidades no aqui e agora.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {therapies.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 p-10 hover:border-primary-gold/30 hover:bg-white/[0.07] transition-all duration-500 group relative overflow-hidden"
                        >
                            {/* Subtle number ID */}
                            <span className="absolute top-6 right-8 text-4xl font-serif font-bold text-white/[0.03] group-hover:text-primary-gold/[0.05] transition-colors">
                                {item.id}
                            </span>

                            <div className="mb-8">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-serif mb-4 group-hover:text-primary-gold transition-colors">{item.title}</h3>
                            <p className="text-muted-text/60 text-sm leading-relaxed font-light group-hover:text-muted-text/80 transition-colors">
                                {item.description}
                            </p>

                            <div className="mt-8 pt-8 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                                <a href="#contato" className="text-[10px] font-bold uppercase tracking-widest text-primary-gold hover:underline">
                                    Saiba Mais
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Specialties;
