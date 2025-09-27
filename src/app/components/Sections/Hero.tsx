'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FaCode } from 'react-icons/fa6';
import { BsArrowRight, BsLightningChargeFill } from 'react-icons/bs';
import Plasma from '../Elements/Plasma';
import { MovingBorderBtn } from '../Elements/MovingBorderBtn';
import { BiArrowToRight, BiUser } from 'react-icons/bi';
import { RiArrowRightLine } from 'react-icons/ri';

export function HeroSection() {
  const [typewriterText, setTypewriterText] = useState('');
  const fullText = 'Building Modern Web Apps,';
  const secondLineText = 'Delivering with Agile Excellence';
  const [showSecondLine, setShowSecondLine] = useState(false);
  const [secondLineTypewriter, setSecondLineTypewriter] = useState('');

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypewriterText(fullText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        setTimeout(() => {
          setShowSecondLine(true);
          let secondIndex = 0;
          const secondTimer = setInterval(() => {
            if (secondIndex < secondLineText.length) {
              setSecondLineTypewriter(secondLineText.substring(0, secondIndex + 1));
              secondIndex++;
            } else {
              clearInterval(secondTimer);
            }
          }, 50);
        }, 300);
      }
    }, 80);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#15171e]">
      {/* Plasma Background */}
      <div className="absolute inset-0 z-0">
        <Plasma
          color="#4cc9f0"
          speed={0.6}
          direction="forward"
          scale={1.1}
          opacity={0.9}
          mouseInteractive={true}
        />
      </div>
      {/* Animated background gradient overlay */}
      <div className="absolute inset-0 bg-[#15171e]/50 z-0" />

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-primary/10 animate-float" />
      <div
        className="absolute bottom-32 right-16 w-16 h-16 rounded-full bg-secondary/10 animate-float"
        style={{ animationDelay: '1s' }}
      />
      <div
        className="absolute top-1/3 right-10 w-12 h-12 rounded-full bg-accent/10 animate-float"
        style={{ animationDelay: '2s' }}
      />
      <div className="container px-4 mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-primary-700 mb-6">
          <MovingBorderBtn className="text-white border-neutral-200 gap-3">
            <BiUser className="w-5 h-5" />
            Mohammed Aboukhatwa
          </MovingBorderBtn>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto">
          {/* Typewriter effect tagline */}
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}>
            <span className="bg-gradient-to-r from-blue-700 via-teal-500 to-lime-300 bg-clip-text text-transparent">
              {typewriterText}
            </span>
            <br />
            {showSecondLine && (
              <span className="text-foreground">
                {secondLineTypewriter}
                {secondLineTypewriter.length < secondLineText.length && <span className="animate-pulse">|</span>}
              </span>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Full-stack developer specializing in React, Next.js, and modern web technologies. Crafting scalable solutions
            with Scrum methodology.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="p-6 cursor-pointer flex items-center transition text-lg duration-300 font-semibold border-2 border-secondary rounded-full border-teal-600 text-white hover:bg-teal-600 hover:text-secondary-foreground shadow-secondary hover:shadow-lg hover:scale-105 transition-bounce group">
              <FaCode className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              View Projects
              <RiArrowRightLine className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="p-6 cursor-pointer flex items-center text-lg transition duration-300 font-semibold border-2 border-secondary rounded-full border-indigo-700 text-white hover:bg-indigo-700 hover:text-secondary-foreground shadow-secondary hover:shadow-lg hover:scale-105 transition-bounce group">
              <BsLightningChargeFill className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform group-hover:animate-pulse" />
              Explore Scrum Process
              <RiArrowRightLine className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
