import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Instagram, MapPin, Calendar } from 'lucide-react';

const itemAnim = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1], delay }
});

const Contact = () => {
    return (
        <section id="contato" className="section-spacing bg-light-bg relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.025] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />
            <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-primary-gold/[0.07] rounded-full blur-[140px] pointer-events-none" />

            <div className="container-custom relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* — Left: Info — */}
                    <div className="flex flex-col gap-6">
                        <motion.span {...itemAnim(0.05)} className="label-gold">Inicie seu Processo</motion.span>

                        <motion.h2
                            {...itemAnim(0.15)}
                            className="text-[clamp(2.5rem,5vw,5rem)] leading-[0.92] tracking-[-0.03em] text-primary-dark-teal"
                        >
                            Agende o seu<br />
                            <em className="not-italic text-primary-gold font-normal">Primeiro Passo</em>
                        </motion.h2>

                        <motion.p {...itemAnim(0.25)} className="text-base md:text-lg text-slate-600 leading-relaxed font-light max-w-lg">
                            O atendimento é realizado em ambiente acolhedor e sigiloso, respeitando o seu tempo e a sua história.
                            Atendo{' '}
                            <strong className="font-semibold text-primary-dark-teal">adolescentes, adultos, casais e crianças</strong>
                            {' '}nas modalidades{' '}
                            <strong className="font-semibold text-primary-dark-teal">Presencial (SP)</strong>
                            {' '}e{' '}
                            <strong className="font-semibold text-primary-dark-teal">Online</strong>.
                        </motion.p>

                        <motion.div {...itemAnim(0.35)} className="space-y-6 mt-4">
                            {[
                                { icon: Calendar, title: 'Horários Flexíveis', desc: 'Sessões individuais de segunda a sexta, com agendamento prévio.', delay: 0.4 },
                                { icon: MapPin, title: 'Consultório em SP', desc: 'Localização privilegiada com infraestrutura pensada no seu conforto.', delay: 0.5 },
                            ].map((f) => {
                                const Icon = f.icon;
                                return (
                                    <motion.div key={f.title} {...itemAnim(f.delay)} className="flex items-start gap-5 group">
                                        <div className="w-11 h-11 rounded-full bg-primary-gold/10 flex items-center justify-center text-primary-gold flex-shrink-0 group-hover:bg-primary-gold group-hover:text-darker-bg transition-all duration-400">
                                            <Icon size={18} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-primary-dark-teal mb-1 uppercase text-[10px] tracking-[0.25em]">{f.title}</h4>
                                            <p className="text-sm text-slate-500 font-light leading-relaxed">{f.desc}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>

                    {/* — Right: Card — */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute -inset-6 bg-primary-gold/[0.06] rounded-[3rem] -z-10 rotate-2" />

                        <div className="bg-darker-bg p-10 md:p-14 rounded-[2.5rem] shadow-premium relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-gold/[0.04] rounded-full blur-[100px] pointer-events-none" />

                            <h3 className="text-2xl font-serif text-white mb-10 tracking-tight">Canais de Escuta</h3>

                            <div className="space-y-7 mb-12">
                                {[
                                    { href: 'https://wa.me/5511983308388', Icon: MessageSquare, label: 'WhatsApp', value: '11 98330-8388', rotate: 'group-hover:rotate-12' },
                                    { href: 'https://instagram.com/psipatriciaraujo', Icon: Instagram, label: 'Instagram', value: '@psipatriciaraujo', rotate: 'group-hover:-rotate-12' },
                                ].map((ch) => (
                                    <motion.a
                                        key={ch.label}
                                        href={ch.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        whileHover={{ x: 4 }}
                                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                        className="flex items-center gap-5 group"
                                    >
                                        <div className={`w-12 h-12 bg-white/[0.04] border border-white/10 rounded-xl flex items-center justify-center text-primary-gold ${ch.rotate} transition-all duration-400 group-hover:bg-primary-gold group-hover:text-darker-bg`}>
                                            <ch.Icon size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-white/35 uppercase tracking-[0.25em] font-bold mb-0.5">{ch.label}</p>
                                            <p className="text-lg font-medium text-white group-hover:text-primary-gold transition-colors duration-300">{ch.value}</p>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>

                            <motion.a
                                href="https://wa.me/5511983308388"
                                target="_blank"
                                rel="noreferrer"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                className="btn-gold w-full rounded-full !text-[11px] block text-center"
                            >
                                Agendar Sessão Experimental
                            </motion.a>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
