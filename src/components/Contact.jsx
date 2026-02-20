import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Instagram, Phone, MapPin, Calendar } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contato" className="section-spacing bg-white text-darker-bg">
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">

                    {/* Contact Text */}
                    <div className="flex flex-col justify-center">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0a4d4d] mb-4 block">Contato</span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-[1.1] tracking-tighter italic font-normal text-dark-bg">Agende sua Sessão</h2>
                        <p className="text-base md:text-lg text-slate-600 leading-relaxed font-light mb-10">
                            Dê o primeiro passo em direção ao seu bem-estar profundo. Atendimentos realizados presencialmente em **São Paulo** e via plataforma segura para pacientes **Online**.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-sm bg-[#f0f4f4] flex items-center justify-center text-[#0a4d4d] flex-shrink-0">
                                    <Calendar size={18} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-darker-bg mb-0.5 uppercase text-[9px] tracking-widest">Disponibilidade</h4>
                                    <p className="text-xs text-slate-500 font-light">Sessões de segunda a sexta, com horários flexíveis.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-sm bg-[#f0f4f4] flex items-center justify-center text-[#0a4d4d] flex-shrink-0">
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-darker-bg mb-0.5 uppercase text-[9px] tracking-widest">Localização</h4>
                                    <p className="text-xs text-slate-500 font-light">Ambiente acolhedor e sigiloso para o seu processo analítico.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact "Card" */}
                    <div className="bg-darker-bg p-10 md:p-14 flex flex-col justify-center relative overflow-hidden">
                        {/* Subtle glow */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-dark-bg/20 rounded-full blur-[100px] pointer-events-none"></div>

                        <div className="relative z-10 w-full">
                            <h3 className="text-2xl md:text-3xl font-serif text-white mb-8 tracking-tight">Canais de Atendimento</h3>

                            <div className="space-y-5 mb-10">
                                <a href="https://wa.me/5511983308388" target="_blank" rel="noreferrer" className="flex items-center gap-5 group hover:translate-x-1 transition-transform duration-300">
                                    <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-primary-gold group-hover:bg-primary-gold group-hover:text-darker-bg transition-all">
                                        <MessageSquare size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[9px] text-white/40 uppercase tracking-widest font-bold mb-0.5">WhatsApp</p>
                                        <p className="text-base font-medium text-white">11 98330-8388</p>
                                    </div>
                                </a>
                                <a href="https://instagram.com/psipatriciaraujo" target="_blank" rel="noreferrer" className="flex items-center gap-5 group hover:translate-x-1 transition-transform duration-300">
                                    <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-primary-gold group-hover:bg-primary-gold group-hover:text-darker-bg transition-all">
                                        <Instagram size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[9px] text-white/40 uppercase tracking-widest font-bold mb-0.5">Instagram</p>
                                        <p className="text-base font-medium text-white">@psipatriciaraujo</p>
                                    </div>
                                </a>
                            </div>

                            <a href="https://wa.me/5511983308388" target="_blank" rel="noreferrer" className="btn-gold w-full !text-[9px]">
                                Agendar via WhatsApp
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
