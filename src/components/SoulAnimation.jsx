import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const SoulAnimation = () => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150 };
    const dx = useSpring(mouseX, springConfig);
    const dy = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const moveX = (clientX - window.innerWidth / 2) / 30;
            const moveY = (clientY - window.innerHeight / 2) / 30;
            mouseX.set(moveX);
            mouseY.set(moveY);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    // Elegant organic paths for morphing - centered better to avoid clipping
    const paths = [
        "M100,40 C130,40 160,70 160,100 C160,130 130,160 100,160 C70,160 40,130 40,100 C40,70 70,40 100,40 Z", // Core Circle
        "M100,50 C140,35 170,80 155,115 C140,150 110,165 85,150 C60,135 35,105 50,70 C65,35 85,60 100,50 Z", // Distorted 1
        "M100,45 C125,30 155,60 160,95 C165,130 135,165 105,155 C75,145 40,130 45,85 C50,40 75,55 100,45 Z", // Distorted 2
        "M100,55 C115,40 145,60 145,100 C145,140 115,160 100,145 C85,160 55,140 55,100 C55,60 85,40 100,55 Z", // Heart-ish
    ];

    const rotate = useTransform(dx, [-20, 20], [-15, 15]);

    return (
        <motion.div 
            style={{ x: dx, y: dy, rotate }}
            className="relative w-full aspect-square max-w-[500px] flex items-center justify-center pointer-events-none"
        >
            {/* Background Glows */}
            <div className="absolute inset-0 bg-primary-gold/5 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute inset-10 bg-primary-dark-teal/10 rounded-full blur-[100px]"></div>

            <svg viewBox="0 0 200 200" className="w-full h-full relative z-10 overflow-visible">
                {/* Layer 1: Core Glow */}
                <motion.path
                    d={paths[0]}
                    animate={{ d: paths }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut"
                    }}
                    fill="url(#soul-gradient-1)"
                    style={{ filter: 'blur(18px)', mixBlendMode: 'screen' }}
                    opacity="0.8"
                />

                {/* Layer 2: Middle Ethereal Layer */}
                <motion.path
                    d={paths[1]}
                    animate={{ d: [paths[1], paths[2], paths[3], paths[1]] }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "linear"
                    }}
                    fill="url(#soul-gradient-2)"
                    style={{ filter: 'blur(12px)', mixBlendMode: 'overlay' }}
                    opacity="0.5"
                />

                {/* Layer 3: Sharpest Inner Layer */}
                <motion.path
                    d={paths[2]}
                    animate={{ d: [paths[2], paths[3], paths[0], paths[2]] }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut"
                    }}
                    fill="url(#soul-gradient-3)"
                    style={{ filter: 'blur(6px)', mixBlendMode: 'plus-lighter' }}
                    opacity="0.7"
                />

                {/* Definitions for Gradients */}
                <defs>
                    <radialGradient id="soul-gradient-1" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#d4a74a" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#0a2d2d" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="soul-gradient-2" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                        <stop offset="60%" stopColor="#d4a74a" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#0a2d2d" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="soul-gradient-3" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#d4a74a" stopOpacity="0.9" />
                        <stop offset="35%" stopColor="#fdfdfb" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#0a2d2d" stopOpacity="0" />
                    </radialGradient>
                </defs>
            </svg>

            {/* Floating particles effect */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-primary-gold/40 rounded-full blur-[1px]"
                    initial={{ 
                        x: Math.random() * 200 - 100, 
                        y: Math.random() * 200 - 100,
                        opacity: 0,
                        scale: 0
                    }}
                    animate={{ 
                        y: [0, -180],
                        opacity: [0, 0.6, 0],
                        scale: [0, 1.2, 0],
                        x: (Math.random() * 80 - 40)
                    }}
                    transition={{
                        duration: 4 + Math.random() * 5,
                        repeat: Infinity,
                        delay: Math.random() * 6,
                        ease: "easeOut"
                    }}
                    style={{
                        zIndex: 20
                    }}
                />
            ))}
        </motion.div>
    );
};

export default SoulAnimation;
